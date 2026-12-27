-- LaunchStack Production Security Tables & Atomic RPC Functions
-- Target: Supabase PostgreSQL
-- Apply manually in the Supabase SQL Editor or via `supabase db push`.
-- DO NOT grant access to `anon` or `authenticated` roles; server uses `service_role` only.

-- ============================================================================
-- 1. Durable Admin JWT Revocation Store
-- ============================================================================
create table if not exists public.admin_revoked_sessions (
  jti text primary key,
  expires_at timestamptz not null,
  revoked_at timestamptz not null default now()
);

create index if not exists idx_admin_revoked_sessions_expires_at
  on public.admin_revoked_sessions (expires_at);

alter table public.admin_revoked_sessions enable row level security;
alter table public.admin_revoked_sessions force row level security;

revoke all on table public.admin_revoked_sessions from public, anon, authenticated;
grant select, insert, update, delete on table public.admin_revoked_sessions to service_role;

-- ============================================================================
-- 2. Shared Rate-Limiting & Brute-Force Protection Store
-- ============================================================================
create table if not exists public.rate_limit_buckets (
  bucket_key text primary key,
  window_start timestamptz not null default now(),
  attempt_count integer not null default 0 check (attempt_count >= 0),
  last_payload_hash text,
  last_submission_at timestamptz,
  expires_at timestamptz not null
);

create index if not exists idx_rate_limit_buckets_expires_at
  on public.rate_limit_buckets (expires_at);

alter table public.rate_limit_buckets enable row level security;
alter table public.rate_limit_buckets force row level security;

revoke all on table public.rate_limit_buckets from public, anon, authenticated, service_role;

-- ============================================================================
-- 3. Atomic RPC: Public Form Rate Limit + Duplicate Cooldown Check & Increment
-- ============================================================================
create or replace function public.consume_form_rate_limit(
  p_bucket_key text,
  p_payload_hash text,
  p_max_attempts integer,
  p_window_seconds integer,
  p_cooldown_seconds integer
)
returns table (
  allowed boolean,
  reason text,
  retry_after_seconds integer,
  remaining integer
)
language plpgsql
security definer
set search_path = pg_catalog, public, pg_temp
as $$
declare
  v_now timestamptz := now();
  v_row public.rate_limit_buckets%rowtype;
  v_window_end timestamptz;
  v_cooldown_end timestamptz;
  v_next_count integer;
begin
  -- Serialize concurrent updates to the same bucket_key
  insert into public.rate_limit_buckets (
    bucket_key, window_start, attempt_count, last_payload_hash, last_submission_at, expires_at
  )
  values (
    p_bucket_key,
    v_now,
    0,
    null,
    null,
    v_now + make_interval(secs => p_window_seconds)
  )
  on conflict (bucket_key) do nothing;

  select *
  into v_row
  from public.rate_limit_buckets
  where bucket_key = p_bucket_key
  for update;

  -- Reset window if expired
  v_window_end := v_row.window_start + make_interval(secs => p_window_seconds);
  if v_now >= v_window_end then
    v_row.window_start := v_now;
    v_row.attempt_count := 0;
    v_window_end := v_now + make_interval(secs => p_window_seconds);
  end if;

  -- Check submission volume limit
  if v_row.attempt_count >= p_max_attempts then
    return query select
      false,
      'rate_limit'::text,
      greatest(1, ceil(extract(epoch from (v_window_end - v_now)))::integer),
      0;
    return;
  end if;

  -- Check immediate duplicate submission cooldown
  if p_payload_hash is not null
     and v_row.last_payload_hash = p_payload_hash
     and v_row.last_submission_at is not null then
    v_cooldown_end := v_row.last_submission_at + make_interval(secs => p_cooldown_seconds);
    if v_now < v_cooldown_end then
      return query select
        false,
        'duplicate'::text,
        greatest(1, ceil(extract(epoch from (v_cooldown_end - v_now)))::integer),
        greatest(0, p_max_attempts - v_row.attempt_count);
      return;
    end if;
  end if;

  v_next_count := v_row.attempt_count + 1;

  update public.rate_limit_buckets
  set
    window_start = v_row.window_start,
    attempt_count = v_next_count,
    last_payload_hash = p_payload_hash,
    last_submission_at = v_now,
    expires_at = greatest(v_window_end, v_now + make_interval(secs => p_cooldown_seconds))
  where bucket_key = p_bucket_key;

  -- Opportunistic bounded cleanup of expired buckets
  delete from public.rate_limit_buckets
  where bucket_key in (
    select bucket_key
    from public.rate_limit_buckets
    where expires_at < v_now
    order by expires_at
    limit 50
    for update skip locked
  );

  return query select
    true,
    'ok'::text,
    0,
    greatest(0, p_max_attempts - v_next_count);
end;
$$;

revoke all on function public.consume_form_rate_limit(text, text, integer, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_form_rate_limit(text, text, integer, integer, integer) to service_role;

-- ============================================================================
-- 4. Atomic RPC: Reserve Admin Login Attempt (Eliminates Check-Then-Record Race)
-- ============================================================================
drop function if exists public.check_login_rate_limit(text, integer, integer);
drop function if exists public.record_failed_login(text, integer, integer);

create or replace function public.reserve_login_attempt(
  p_bucket_key text,
  p_max_attempts integer,
  p_window_seconds integer
)
returns table (
  allowed boolean,
  retry_after_seconds integer,
  attempt_count integer
)
language plpgsql
security definer
set search_path = pg_catalog, public, pg_temp
as $$
declare
  v_now timestamptz := now();
  v_row public.rate_limit_buckets%rowtype;
  v_window_end timestamptz;
  v_next_count integer;
begin
  if p_max_attempts <= 0 or p_window_seconds <= 0 then
    raise exception 'Invalid rate limit configuration';
  end if;

  -- Serialize concurrent login attempts on the same bucket_key
  insert into public.rate_limit_buckets (
    bucket_key, window_start, attempt_count, expires_at
  )
  values (
    p_bucket_key,
    v_now,
    0,
    v_now + make_interval(secs => p_window_seconds)
  )
  on conflict (bucket_key) do nothing;

  select *
  into v_row
  from public.rate_limit_buckets
  where bucket_key = p_bucket_key
  for update;

  v_window_end := v_row.window_start + make_interval(secs => p_window_seconds);
  if v_now >= v_window_end then
    v_row.window_start := v_now;
    v_row.attempt_count := 0;
    v_window_end := v_now + make_interval(secs => p_window_seconds);
  end if;

  if v_row.attempt_count >= p_max_attempts then
    return query select
      false,
      greatest(1, ceil(extract(epoch from (v_window_end - v_now)))::integer),
      v_row.attempt_count;
    return;
  end if;

  v_next_count := v_row.attempt_count + 1;

  update public.rate_limit_buckets
  set
    window_start = v_row.window_start,
    attempt_count = v_next_count,
    expires_at = v_window_end
  where bucket_key = p_bucket_key;

  -- Opportunistic bounded cleanup of expired buckets
  delete from public.rate_limit_buckets
  where bucket_key in (
    select bucket_key
    from public.rate_limit_buckets
    where expires_at < v_now
    order by expires_at
    limit 50
    for update skip locked
  );

  return query select true, 0, v_next_count;
end;
$$;

revoke all on function public.reserve_login_attempt(text, integer, integer) from public, anon, authenticated;
grant execute on function public.reserve_login_attempt(text, integer, integer) to service_role;

-- ============================================================================
-- 5. Atomic RPC: Clear Login Attempts on Success
-- ============================================================================
create or replace function public.clear_login_attempts(p_bucket_key text)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public, pg_temp
as $$
begin
  delete from public.rate_limit_buckets where bucket_key = p_bucket_key;
end;
$$;

revoke all on function public.clear_login_attempts(text) from public, anon, authenticated;
grant execute on function public.clear_login_attempts(text) to service_role;
