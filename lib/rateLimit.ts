import 'server-only';
import { getSupabaseServiceRoleClient } from './supabaseServer';

interface RateRecord {
  timestamps: number[];
  lastPayloadHash?: string;
  lastSubmissionTime?: number;
}

const formMaps = new Map<string, Map<string, RateRecord>>();
const loginAttemptsMap = new Map<string, number[]>();

// Public form limits: 5 submissions per 10-minute window, 60s duplicate cooldown
const MAX_SUBMISSIONS_PER_WINDOW = 5;
const WINDOW_DURATION_SECONDS = 10 * 60;
const WINDOW_DURATION_MS = WINDOW_DURATION_SECONDS * 1000;
const DUPLICATE_COOLDOWN_SECONDS = 60;
const DUPLICATE_COOLDOWN_MS = DUPLICATE_COOLDOWN_SECONDS * 1000;

// Admin login brute-force limits: max 5 failed attempts per 15 minutes
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_WINDOW_SECONDS = 15 * 60;
const LOGIN_WINDOW_MS = LOGIN_WINDOW_SECONDS * 1000;

/**
 * Extracts a client IP address safely from Next.js request headers.
 */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return headers.get('x-real-ip') || '127.0.0.1';
}

/**
 * Creates a deterministic hash of payload contents to detect immediate duplicates.
 */
export function createPayloadHash(...parts: string[]): string {
  const normalized = parts.map((p) => p.toLowerCase().trim().slice(0, 100)).join('|');
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash << 5) - hash + normalized.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString(36);
}

function getNamespaceMap(namespace: string): Map<string, RateRecord> {
  let map = formMaps.get(namespace);
  if (!map) {
    map = new Map<string, RateRecord>();
    formMaps.set(namespace, map);
  }
  return map;
}

function cleanupExpiredRecords(map: Map<string, RateRecord>, now: number) {
  if (map.size > 2000) {
    for (const [key, record] of map.entries()) {
      record.timestamps = record.timestamps.filter((t) => now - t < WINDOW_DURATION_MS);
      if (record.timestamps.length === 0) {
        map.delete(key);
      }
    }
  }
}

export interface RateLimitCheckResult {
  isAllowed: boolean;
  status: number;
  message?: string;
  retryAfterSeconds?: number;
}

function buildBucketKey(namespace: string, clientIp: string): string {
  const safeIp = (clientIp || 'unknown-client').slice(0, 64);
  return `${namespace}:${safeIp}`;
}

/**
 * Atomically checks and consumes a public form rate-limit slot.
 * Uses Supabase Postgres RPC in production (and whenever configured) to prevent
 * cross-instance and concurrent-request bypass. Fails with 503 if unavailable in production.
 */
export async function checkFormRateLimit(
  namespace: string,
  clientIp: string,
  payloadHash: string
): Promise<RateLimitCheckResult> {
  const supabase = getSupabaseServiceRoleClient();
  const isProduction = process.env.NODE_ENV === 'production';

  if (supabase) {
    try {
      const { data, error } = await supabase.rpc('consume_form_rate_limit', {
        p_bucket_key: buildBucketKey(namespace, clientIp),
        p_payload_hash: payloadHash,
        p_max_attempts: MAX_SUBMISSIONS_PER_WINDOW,
        p_window_seconds: WINDOW_DURATION_SECONDS,
        p_cooldown_seconds: DUPLICATE_COOLDOWN_SECONDS,
      });

      if (error) {
        console.error(`[rateLimit] Shared RPC error (${namespace}):`, error.message);
        return {
          isAllowed: false,
          status: 503,
          message: 'Service temporarily unavailable. Please try again shortly.',
        };
      }

      const row = Array.isArray(data) ? data[0] : data;
      if (!row || typeof row.allowed !== 'boolean') {
        console.error(`[rateLimit] Invalid RPC payload (${namespace})`);
        return {
          isAllowed: false,
          status: 503,
          message: 'Service temporarily unavailable. Please try again shortly.',
        };
      }

      if (!row.allowed) {
        const retryAfter = typeof row.retry_after_seconds === 'number' ? row.retry_after_seconds : undefined;
        return {
          isAllowed: false,
          status: 429,
          retryAfterSeconds: retryAfter,
          message:
            row.reason === 'duplicate'
              ? 'An identical request was just received. Please wait a minute before resubmitting.'
              : 'Too many submissions from this connection. Please wait a few minutes before trying again.',
        };
      }

      return { isAllowed: true, status: 200 };
    } catch (err) {
      console.error(`[rateLimit] Shared RPC exception (${namespace}):`, err instanceof Error ? err.message : err);
      return {
        isAllowed: false,
        status: 503,
        message: 'Service temporarily unavailable. Please try again shortly.',
      };
    }
  }

  if (isProduction) {
    console.error(`[rateLimit] Shared rate-limit store unavailable in production (${namespace}).`);
    return {
      isAllowed: false,
      status: 503,
      message: 'Service temporarily unavailable. Please try again shortly.',
    };
  }

  // Local development fallback (atomic within single dev Node process)
  const now = Date.now();
  const map = getNamespaceMap(namespace);
  cleanupExpiredRecords(map, now);

  const ipKey = clientIp || 'unknown-client';
  const record = map.get(ipKey) || { timestamps: [] };
  record.timestamps = record.timestamps.filter((t) => now - t < WINDOW_DURATION_MS);

  if (record.timestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    return {
      isAllowed: false,
      status: 429,
      message: 'Too many submissions from this connection. Please wait a few minutes before trying again.',
    };
  }

  if (
    record.lastPayloadHash === payloadHash &&
    record.lastSubmissionTime &&
    now - record.lastSubmissionTime < DUPLICATE_COOLDOWN_MS
  ) {
    return {
      isAllowed: false,
      status: 429,
      message: 'An identical request was just received. Please wait a minute before resubmitting.',
    };
  }

  record.timestamps.push(now);
  record.lastPayloadHash = payloadHash;
  record.lastSubmissionTime = now;
  map.set(ipKey, record);

  return { isAllowed: true, status: 200 };
}

/**
 * Atomic wrapper for /api/contact rate limiting.
 */
export async function checkRateLimit(
  clientIp: string,
  email: string,
  company: string,
  details: string
): Promise<RateLimitCheckResult> {
  return checkFormRateLimit('contact', clientIp, createPayloadHash(email, company, details.slice(0, 80)));
}

/**
 * Atomically checks and reserves an admin login attempt slot in a single operation.
 * Prevents concurrent login bursts from exceeding MAX_LOGIN_ATTEMPTS before credential verification.
 * Fails closed (503) in production if the shared rate-limit store fails or is unavailable.
 */
export async function reserveLoginAttempt(clientIp: string): Promise<RateLimitCheckResult> {
  const supabase = getSupabaseServiceRoleClient();
  const isProduction = process.env.NODE_ENV === 'production';

  if (supabase) {
    try {
      const { data, error } = await supabase.rpc('reserve_login_attempt', {
        p_bucket_key: buildBucketKey('admin-login', clientIp),
        p_max_attempts: MAX_LOGIN_ATTEMPTS,
        p_window_seconds: LOGIN_WINDOW_SECONDS,
      });

      if (error) {
        console.error('[rateLimit] Login reservation RPC error; failing closed:', error.message);
        return {
          isAllowed: false,
          status: 503,
          message: 'Authentication abuse protection unavailable. Please try again shortly.',
        };
      }

      const row = Array.isArray(data) ? data[0] : data;
      if (!row || typeof row.allowed !== 'boolean' || typeof row.attempt_count !== 'number') {
        console.error('[rateLimit] Invalid RPC payload from reserve_login_attempt');
        return {
          isAllowed: false,
          status: 503,
          message: 'Authentication abuse protection unavailable. Please try again shortly.',
        };
      }

      if (!row.allowed) {
        const retryAfterSeconds = typeof row.retry_after_seconds === 'number' ? row.retry_after_seconds : 60;
        return {
          isAllowed: false,
          status: 429,
          retryAfterSeconds,
          message: `Too many failed login attempts. Please wait ${Math.ceil(retryAfterSeconds / 60)} minute(s) before trying again.`,
        };
      }

      return { isAllowed: true, status: 200 };
    } catch (err) {
      console.error(
        '[rateLimit] Login reservation RPC threw; failing closed:',
        err instanceof Error ? err.message : err
      );
      return {
        isAllowed: false,
        status: 503,
        message: 'Authentication abuse protection unavailable. Please try again shortly.',
      };
    }
  }

  if (isProduction) {
    console.error('[rateLimit] Login rate-limit store unavailable in production; failing closed.');
    return {
      isAllowed: false,
      status: 503,
      message: 'Authentication abuse protection unavailable. Please try again shortly.',
    };
  }

  const now = Date.now();
  const ipKey = clientIp || 'unknown-client';
  const attempts = (loginAttemptsMap.get(ipKey) || []).filter((t) => now - t < LOGIN_WINDOW_MS);

  if (attempts.length >= MAX_LOGIN_ATTEMPTS) {
    loginAttemptsMap.set(ipKey, attempts);
    const oldest = attempts[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((LOGIN_WINDOW_MS - (now - oldest)) / 1000));
    return {
      isAllowed: false,
      status: 429,
      retryAfterSeconds,
      message: `Too many failed login attempts. Please wait ${Math.ceil(retryAfterSeconds / 60)} minute(s) before trying again.`,
    };
  }

  attempts.push(now);
  loginAttemptsMap.set(ipKey, attempts);

  return { isAllowed: true, status: 200 };
}

/**
 * Clears failed login attempts after successful authentication.
 */
export async function clearLoginAttempts(clientIp: string): Promise<void> {
  const supabase = getSupabaseServiceRoleClient();
  if (supabase) {
    const { error } = await supabase.rpc('clear_login_attempts', {
      p_bucket_key: buildBucketKey('admin-login', clientIp),
    });
    if (error) {
      console.warn('[rateLimit] Failed to clear login attempts:', error.message);
    }
    return;
  }

  loginAttemptsMap.delete(clientIp || 'unknown-client');
}
