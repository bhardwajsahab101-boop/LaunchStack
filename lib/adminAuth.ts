import 'server-only';
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { getSupabaseServiceRoleClient } from './supabaseServer';

export const ADMIN_SESSION_COOKIE = 'launchstack_admin_session';
const SESSION_DURATION_SECONDS = 8 * 60 * 60; // 8 hours

// Development-only fallback revocation set when Supabase service-role is not configured locally
const devRevokedSessions = new Map<string, number>();

export interface AdminSession {
  email: string;
  jti: string;
  expiresAt: number;
}

export interface AdminEnvStatus {
  configured: boolean;
  missing: string[];
}

/**
 * Validates that required server-only admin environment variables are present.
 * Never falls back to hardcoded credentials or secrets.
 */
export function checkAdminEnvConfig(): AdminEnvStatus {
  const missing: string[] = [];
  if (!process.env.ADMIN_EMAIL?.trim()) missing.push('ADMIN_EMAIL');
  if (!process.env.ADMIN_PASSWORD_HASH?.trim()) missing.push('ADMIN_PASSWORD_HASH');
  if (!process.env.ADMIN_SESSION_SECRET?.trim() || process.env.ADMIN_SESSION_SECRET.trim().length < 16) {
    missing.push('ADMIN_SESSION_SECRET (min 16 chars)');
  }

  return {
    configured: missing.length === 0,
    missing,
  };
}

function getSessionSecretKey(): Uint8Array {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret || secret.length < 16) {
    throw new Error('ADMIN_SESSION_SECRET is missing or too short.');
  }
  return new TextEncoder().encode(secret);
}

function timingSafeStringMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Verifies an admin email and plaintext password against server-only env config.
 * Supports bcrypt ($2a$/$2b$/$2y$) and Node scrypt (scrypt:<saltHex>:<hashHex>).
 */
export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const envStatus = checkAdminEnvConfig();
  if (!envStatus.configured) {
    return false;
  }

  const expectedEmail = process.env.ADMIN_EMAIL!.trim().toLowerCase();
  const storedHash = process.env.ADMIN_PASSWORD_HASH!.trim();
  const normalizedEmail = email.trim().toLowerCase();

  const emailMatches = timingSafeStringMatch(normalizedEmail, expectedEmail);

  let passwordMatches = false;
  if (storedHash.startsWith('$2a$') || storedHash.startsWith('$2b$') || storedHash.startsWith('$2y$')) {
    passwordMatches = await bcrypt.compare(password, storedHash);
  } else if (storedHash.startsWith('scrypt:')) {
    const parts = storedHash.split(':');
    if (parts.length === 3) {
      const [, saltHex, hashHex] = parts;
      const derived = crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), 64);
      const expected = Buffer.from(hashHex, 'hex');
      if (derived.length === expected.length) {
        passwordMatches = crypto.timingSafeEqual(derived, expected);
      }
    }
  }

  return emailMatches && passwordMatches;
}

/**
 * Issues a signed HS256 JWT session cookie with HttpOnly, Secure, and SameSite=Strict.
 */
export async function createAdminSession(email: string): Promise<{ expiresAt: number }> {
  const jti = crypto.randomUUID();
  const nowSec = Math.floor(Date.now() / 1000);
  const expiresAtSec = nowSec + SESSION_DURATION_SECONDS;

  const token = await new SignJWT({
    sub: email.trim().toLowerCase(),
    role: 'admin',
    jti,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt(nowSec)
    .setExpirationTime(expiresAtSec)
    .sign(getSessionSecretKey());

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_DURATION_SECONDS,
  });

  return { expiresAt: expiresAtSec * 1000 };
}

function pruneDevRevokedSessions(nowMs: number) {
  if (devRevokedSessions.size > 200) {
    for (const [jti, expMs] of devRevokedSessions.entries()) {
      if (expMs <= nowMs) {
        devRevokedSessions.delete(jti);
      }
    }
  }
}

async function verifyJwtStructure(token: string): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, getSessionSecretKey(), {
      algorithms: ['HS256'],
    });

    const email = typeof payload.sub === 'string' ? payload.sub : '';
    const role = payload.role;
    const jti = typeof payload.jti === 'string' ? payload.jti : '';
    const exp = typeof payload.exp === 'number' ? payload.exp * 1000 : 0;

    if (!email || role !== 'admin' || !jti || exp <= Date.now()) {
      return null;
    }

    const expectedEmail = process.env.ADMIN_EMAIL!.trim().toLowerCase();
    if (!timingSafeStringMatch(email.toLowerCase(), expectedEmail)) {
      return null;
    }

    return { email, jti, expiresAt: exp };
  } catch {
    return null;
  }
}

/**
 * Checks whether a token JTI is revoked using the durable Supabase store.
 * Fails closed (returns true = treat as unusable) if the durable revocation store is unavailable in production or errors.
 */
async function isSessionRevokedOrUnavailable(jti: string): Promise<boolean> {
  const supabase = getSupabaseServiceRoleClient();
  const isProduction = process.env.NODE_ENV === 'production';

  if (!supabase) {
    if (isProduction) {
      console.error('[adminAuth] Durable revocation store unavailable in production; failing closed.');
      return true;
    }
    pruneDevRevokedSessions(Date.now());
    return devRevokedSessions.has(jti);
  }

  try {
    const { data, error } = await supabase
      .from('admin_revoked_sessions')
      .select('jti')
      .eq('jti', jti)
      .maybeSingle();

    if (error) {
      console.error('[adminAuth] Revocation check query failed; failing closed:', error.message);
      return true;
    }

    return Boolean(data);
  } catch (err) {
    console.error('[adminAuth] Revocation check threw; failing closed:', err instanceof Error ? err.message : err);
    return true;
  }
}

/**
 * Validates the current HTTP-only admin session cookie on the server.
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  const envStatus = checkAdminEnvConfig();
  if (!envStatus.configured) {
    return null;
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) {
    return null;
  }

  const parsed = await verifyJwtStructure(token);
  if (!parsed) {
    return null;
  }

  const blocked = await isSessionRevokedOrUnavailable(parsed.jti);
  if (blocked) {
    return null;
  }

  return parsed;
}

/**
 * Persists durable token revocation before clearing the session cookie.
 * Fails closed in production if revocation cannot be persisted.
 */
export async function destroyAdminSession(): Promise<{ ok: boolean; error?: string }> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const envStatus = checkAdminEnvConfig();
  const isProduction = process.env.NODE_ENV === 'production';

  if (token && envStatus.configured) {
    const parsed = await verifyJwtStructure(token);
    if (parsed) {
      const supabase = getSupabaseServiceRoleClient();
      if (!supabase) {
        if (isProduction) {
          return { ok: false, error: 'Session revocation service unavailable.' };
        }
        pruneDevRevokedSessions(Date.now());
        devRevokedSessions.set(parsed.jti, parsed.expiresAt);
      } else {
        const nowIso = new Date().toISOString();
        const { error } = await supabase
          .from('admin_revoked_sessions')
          .upsert(
            {
              jti: parsed.jti,
              expires_at: new Date(parsed.expiresAt).toISOString(),
              revoked_at: nowIso,
            },
            { onConflict: 'jti' }
          );

        if (error) {
          console.error('[adminAuth] Failed to persist revoked session:', error.message);
          return { ok: false, error: 'Unable to revoke session cleanly.' };
        }

        // Best-effort cleanup of already-expired revocation rows
        const { error: cleanupError } = await supabase
          .from('admin_revoked_sessions')
          .delete()
          .lt('expires_at', nowIso);

        if (cleanupError) {
          console.warn('[adminAuth] Expired revocation cleanup skipped:', cleanupError.message);
        }
      }
    }
  }

  cookieStore.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });

  return { ok: true };
}

function resolveExpectedOrigin(req: Request): string | null {
  const host = req.headers.get('x-forwarded-host')?.split(',')[0].trim() || req.headers.get('host')?.trim();
  if (!host) return null;

  let proto = req.headers.get('x-forwarded-proto')?.split(',')[0].trim();
  if (!proto) {
    try {
      proto = new URL(req.url).protocol.replace(':', '');
    } catch {
      proto = process.env.NODE_ENV === 'production' ? 'https' : 'http';
    }
  }

  return `${proto}://${host}`;
}

/**
 * Enforces strict CSRF protection for cookie-authenticated admin mutations and auth requests.
 * Requires X-Requested-With: XMLHttpRequest AND an exact same-origin Origin or Referer header.
 */
export function verifyAdminCsrf(req: Request): { valid: boolean; reason?: string } {
  const requestedWith = req.headers.get('x-requested-with');
  if (requestedWith !== 'XMLHttpRequest') {
    return { valid: false, reason: 'Missing required X-Requested-With header.' };
  }

  const expectedOrigin = resolveExpectedOrigin(req);
  if (!expectedOrigin) {
    return { valid: false, reason: 'Unable to verify target host.' };
  }

  const origin = req.headers.get('origin')?.trim();
  const referer = req.headers.get('referer')?.trim();

  if (origin) {
    if (origin === 'null') {
      return { valid: false, reason: 'Null Origin rejected.' };
    }
    try {
      const originUrl = new URL(origin);
      if (originUrl.origin !== expectedOrigin) {
        return { valid: false, reason: 'Cross-origin request rejected.' };
      }
      return { valid: true };
    } catch {
      return { valid: false, reason: 'Invalid Origin header.' };
    }
  }

  if (referer) {
    try {
      const refererUrl = new URL(referer);
      if (refererUrl.origin !== expectedOrigin) {
        return { valid: false, reason: 'Cross-origin referer rejected.' };
      }
      return { valid: true };
    } catch {
      return { valid: false, reason: 'Invalid Referer header.' };
    }
  }

  return { valid: false, reason: 'Missing Origin or Referer header.' };
}
