# LaunchStack Supabase Security Setup

Apply [20261227_security_tables.sql](file:///d:/LaunchStack/supabase/migrations/20261227_security_tables.sql) to your Supabase project before deploying to production.

## Migration Steps

1. Open the Supabase Dashboard -> **SQL Editor** (or use Supabase CLI: `supabase db push`).
2. Paste and execute the contents of `supabase/migrations/20261227_security_tables.sql`.
3. Verify the following objects exist in `public`:
   - Table `public.admin_revoked_sessions` (RLS enabled + forced, `anon`/`authenticated` revoked; `select, insert, update, delete` granted to `service_role`)
   - Table `public.rate_limit_buckets` (RLS enabled + forced, direct access revoked from `public`/`anon`/`authenticated`/`service_role`; accessed only via `SECURITY DEFINER` RPCs)
   - Functions `consume_form_rate_limit`, `reserve_login_attempt`, `clear_login_attempts` (`search_path = pg_catalog, public, pg_temp`, executable only by `service_role`).
4. Ensure `SUPABASE_URL` (or `NEXT_PUBLIC_SUPABASE_URL`) and `SUPABASE_SERVICE_ROLE_KEY` are configured in your production environment.
