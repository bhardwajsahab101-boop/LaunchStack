import { createClient, SupabaseClient } from '@supabase/supabase-js';

let cachedAdminClient: { key: string; client: SupabaseClient } | null = null;
let cachedServiceRoleClient: { key: string; client: SupabaseClient } | null = null;

export interface SupabaseConfigStatus {
  isConfigured: boolean;
  error?: string;
}

function isPlaceholderCredential(url: string, key: string): boolean {
  return (
    url === 'https://your-project-ref.supabase.co' ||
    key.includes('your-supabase-service-role-key') ||
    key.includes('your_supabase')
  );
}

/**
 * Checks whether Supabase environment variables are properly provided on the server.
 */
export function checkSupabaseConfig(): SupabaseConfigStatus {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return {
      isConfigured: false,
      error: 'Supabase credentials are not configured.',
    };
  }

  if (isPlaceholderCredential(url, key)) {
    return {
      isConfigured: false,
      error: 'Supabase contains placeholder credentials.',
    };
  }

  return { isConfigured: true };
}

/**
 * Checks strictly for privileged server-side service-role Supabase credentials.
 * Never falls back to anon or publishable keys.
 */
export function checkSupabaseServiceRoleConfig(): SupabaseConfigStatus {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return {
      isConfigured: false,
      error: 'Supabase service-role credentials are not configured.',
    };
  }

  if (isPlaceholderCredential(url, serviceKey)) {
    return {
      isConfigured: false,
      error: 'Supabase service-role credentials contain placeholder values.',
    };
  }

  return { isConfigured: true };
}

/**
 * Returns an authenticated Supabase client for server-side lead inserts.
 */
export function getSupabaseAdminClient(): SupabaseClient | null {
  const status = checkSupabaseConfig();
  if (!status.isConfigured) {
    return null;
  }

  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)!;
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY
  )!;
  const cacheKey = `${url}|${key}`;

  if (cachedAdminClient && cachedAdminClient.key === cacheKey) {
    return cachedAdminClient.client;
  }

  const client = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  cachedAdminClient = { key: cacheKey, client };
  return client;
}

/**
 * Returns a strict service-role Supabase client for security-critical tables and RPCs.
 * Returns null if SUPABASE_SERVICE_ROLE_KEY is missing.
 */
export function getSupabaseServiceRoleClient(): SupabaseClient | null {
  const status = checkSupabaseServiceRoleConfig();
  if (!status.isConfigured) {
    return null;
  }

  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)!;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const cacheKey = `${url}|${serviceKey}`;

  if (cachedServiceRoleClient && cachedServiceRoleClient.key === cacheKey) {
    return cachedServiceRoleClient.client;
  }

  const client = createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  cachedServiceRoleClient = { key: cacheKey, client };
  return client;
}
