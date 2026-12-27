import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import { spawn, execFileSync } from 'node:child_process';

const REPO_DIR = process.cwd();
const MIGRATION_PATH = path.join(REPO_DIR, 'supabase', 'migrations', '20261227_security_tables.sql');
const PG_BIN_DIR = 'C:\\Program Files\\PostgreSQL\\18\\bin';
const INITDB_BIN = path.join(PG_BIN_DIR, 'initdb.exe');
const PG_CTL_BIN = path.join(PG_BIN_DIR, 'pg_ctl.exe');
const PSQL_BIN = path.join(PG_BIN_DIR, 'psql.exe');
const DB_NAME = 'launchstack_pg_test';

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : null;
      srv.close(() => {
        if (!port) reject(new Error('Failed to allocate ephemeral port'));
        else resolve(port);
      });
    });
  });
}

function spawnPsql(args, stdinSql = null) {
  return new Promise((resolve) => {
    const child = spawn(PSQL_BIN, args, { stdio: ['pipe', 'pipe', 'pipe'] });
    const out = [];
    const err = [];
    child.stdout.on('data', (d) => out.push(d));
    child.stderr.on('data', (d) => err.push(d));
    child.on('close', (code) => {
      resolve({
        code,
        stdout: Buffer.concat(out).toString('utf8').trim(),
        stderr: Buffer.concat(err).toString('utf8').trim(),
      });
    });
    if (stdinSql !== null) {
      child.stdin.end(stdinSql, 'utf8');
    } else {
      child.stdin.end();
    }
  });
}

async function runPsql(port, sql, { database = DB_NAME, allowFailure = false } = {}) {
  const res = await spawnPsql(
    ['-X', '-q', '-v', 'ON_ERROR_STOP=1', '-At', '-F', '|', '-h', '127.0.0.1', '-p', String(port), '-U', 'postgres', '-d', database],
    sql
  );
  if (res.code === 0) {
    return { ok: true, stdout: res.stdout, stderr: res.stderr };
  }
  if (allowFailure) {
    return { ok: false, stdout: res.stdout, stderr: res.stderr };
  }
  throw new Error(`psql failed (exit ${res.code}): ${res.stderr}\nSQL:\n${sql}`);
}

async function runMigrationFile(port) {
  const res = await spawnPsql([
    '-X', '-q', '-v', 'ON_ERROR_STOP=1', '-h', '127.0.0.1', '-p', String(port), '-U', 'postgres', '-d', DB_NAME, '-f', MIGRATION_PATH,
  ]);
  if (res.code !== 0) {
    throw new Error(`Migration psql failed (exit ${res.code}): ${res.stderr}`);
  }
  return { stdout: res.stdout, stderr: res.stderr };
}

test('Phase 7 Real PostgreSQL 18 Validation Suite (isolated ephemeral cluster)', { timeout: 120000 }, async (t) => {
  assert.ok(fs.existsSync(INITDB_BIN), `PostgreSQL initdb not found at ${INITDB_BIN}`);
  assert.ok(fs.existsSync(PG_CTL_BIN), `PostgreSQL pg_ctl not found at ${PG_CTL_BIN}`);
  assert.ok(fs.existsSync(PSQL_BIN), `PostgreSQL psql not found at ${PSQL_BIN}`);

  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ls_pg18_'));
  const pgData = path.join(tempRoot, 'data');
  const pgLog = path.join(tempRoot, 'postgres.log');
  const port = await getFreePort();

  // Initialize isolated cluster (never touches running Windows PostgreSQL service)
  execFileSync(INITDB_BIN, ['-D', pgData, '-U', 'postgres', '-A', 'trust', '--encoding=UTF8', '--locale=C'], {
    stdio: 'pipe',
  });

  execFileSync(
    PG_CTL_BIN,
    ['-D', pgData, '-l', pgLog, '-o', `-p ${port} -h 127.0.0.1 -c max_connections=100`, '-w', 'start'],
    { stdio: 'ignore' }
  );

  try {
    await runPsql(
      port,
      `
      CREATE DATABASE ${DB_NAME};
      CREATE ROLE anon NOLOGIN NOINHERIT;
      CREATE ROLE authenticated NOLOGIN NOINHERIT;
      CREATE ROLE service_role NOLOGIN NOINHERIT BYPASSRLS;
      CREATE ROLE lowpriv_tester NOLOGIN NOINHERIT;
      `,
      { database: 'postgres' }
    );

    await t.test('1. Migration syntax, execution, and idempotency', async () => {
      await runMigrationFile(port);
      // Run second time to confirm clean re-run idempotency
      await runMigrationFile(port);
    });

    await t.test('2. Table creation, constraints, and indexes exist', async () => {
      const tables = await runPsql(
        port,
        `
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = 'public'
          AND tablename IN ('admin_revoked_sessions', 'rate_limit_buckets')
        ORDER BY tablename;
        `
      );
      assert.deepEqual(tables.stdout.split(/\r?\n/), ['admin_revoked_sessions', 'rate_limit_buckets']);

      const indexes = await runPsql(
        port,
        `
        SELECT indexname
        FROM pg_indexes
        WHERE schemaname = 'public'
          AND indexname IN (
            'admin_revoked_sessions_pkey',
            'idx_admin_revoked_sessions_expires_at',
            'rate_limit_buckets_pkey',
            'idx_rate_limit_buckets_expires_at'
          )
        ORDER BY indexname;
        `
      );
      assert.deepEqual(indexes.stdout.split(/\r?\n/), [
        'admin_revoked_sessions_pkey',
        'idx_admin_revoked_sessions_expires_at',
        'idx_rate_limit_buckets_expires_at',
        'rate_limit_buckets_pkey',
      ]);

      const negAttempt = await runPsql(
        port,
        `
        INSERT INTO public.rate_limit_buckets (bucket_key, attempt_count, expires_at)
        VALUES ('bad-check', -1, now() + interval '5 minutes');
        `,
        { allowFailure: true }
      );
      assert.equal(negAttempt.ok, false);
      assert.match(negAttempt.stderr, /check constraint|violates check constraint/i);
    });

    await t.test('3. RLS enabled, FORCE ROW LEVEL SECURITY active, and default-deny enforced', async () => {
      const rlsFlags = await runPsql(
        port,
        `
        SELECT relname || ':' || relrowsecurity || ':' || relforcerowsecurity
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public'
          AND c.relname IN ('admin_revoked_sessions', 'rate_limit_buckets')
        ORDER BY relname;
        `
      );
      assert.deepEqual(rlsFlags.stdout.split(/\r?\n/), [
        'admin_revoked_sessions:true:true',
        'rate_limit_buckets:true:true',
      ]);

      // Seed rows as owner to verify non-privileged / non-BYPASSRLS role visibility
      await runPsql(
        port,
        `
        INSERT INTO public.admin_revoked_sessions (jti, expires_at)
        VALUES ('seed-rls-jti', now() + interval '1 hour');
        INSERT INTO public.rate_limit_buckets (bucket_key, attempt_count, expires_at)
        VALUES ('seed-rls-bucket', 2, now() + interval '1 hour');
        `
      );

      for (const role of ['anon', 'authenticated']) {
        for (const table of ['admin_revoked_sessions', 'rate_limit_buckets']) {
          const res = await runPsql(
            port,
            `BEGIN; SET LOCAL ROLE ${role}; SELECT count(*) FROM public.${table}; COMMIT;`,
            { allowFailure: true }
          );
          assert.equal(res.ok, false, `${role} must not have SELECT on ${table}`);
          assert.match(res.stderr, /permission denied/i);
        }
      }

      // Grant temporary SELECT to non-BYPASSRLS role: RLS with 0 policies must still return 0 rows
      const rlsCount = await runPsql(
        port,
        `
        BEGIN;
        GRANT SELECT ON public.admin_revoked_sessions TO lowpriv_tester;
        SET LOCAL ROLE lowpriv_tester;
        SELECT count(*) FROM public.admin_revoked_sessions;
        ROLLBACK;
        `
      );
      assert.equal(rlsCount.stdout.split(/\r?\n/).pop(), '0');

      await runPsql(
        port,
        `
        DELETE FROM public.admin_revoked_sessions WHERE jti = 'seed-rls-jti';
        DELETE FROM public.rate_limit_buckets WHERE bucket_key = 'seed-rls-bucket';
        `
      );
    });

    await t.test('4. Service-role table privileges (UPDATE on admin_revoked_sessions, zero direct access on rate_limit_buckets)', async () => {
      const upsertSelect = await runPsql(
        port,
        `
        BEGIN;
        SET LOCAL ROLE service_role;
        INSERT INTO public.admin_revoked_sessions (jti, expires_at) VALUES ('sr-priv-check', now() + interval '1 hour');
        SELECT jti FROM public.admin_revoked_sessions WHERE jti = 'sr-priv-check';
        INSERT INTO public.admin_revoked_sessions (jti, expires_at) VALUES ('sr-priv-check', now() + interval '2 hours')
          ON CONFLICT (jti) DO UPDATE SET expires_at = EXCLUDED.expires_at;
        DELETE FROM public.admin_revoked_sessions WHERE jti = 'sr-priv-check';
        COMMIT;
        `
      );
      assert.equal(upsertSelect.stdout, 'sr-priv-check');

      for (const stmt of [
        `SELECT count(*) FROM public.rate_limit_buckets;`,
        `INSERT INTO public.rate_limit_buckets (bucket_key, expires_at) VALUES ('x', now());`,
        `UPDATE public.rate_limit_buckets SET attempt_count = 9;`,
        `DELETE FROM public.rate_limit_buckets;`,
      ]) {
        const res = await runPsql(
          port,
          `BEGIN; SET LOCAL ROLE service_role; ${stmt} COMMIT;`,
          { allowFailure: true }
        );
        assert.equal(res.ok, false, `service_role must be denied direct table statement: ${stmt}`);
        assert.match(res.stderr, /permission denied/i);
      }
    });

    await t.test('5. RPC execute permissions, SECURITY DEFINER, and hardened search_path', async () => {
      const procs = await runPsql(
        port,
        `
        SELECT p.proname || ':' || p.prosecdef || ':' || coalesce(array_to_string(p.proconfig, ';'), '')
        FROM pg_proc p
        JOIN pg_namespace n ON n.oid = p.pronamespace
        WHERE n.nspname = 'public'
          AND p.proname IN ('consume_form_rate_limit', 'reserve_login_attempt', 'clear_login_attempts')
        ORDER BY p.proname;
        `
      );
      assert.deepEqual(procs.stdout.split(/\r?\n/), [
        'clear_login_attempts:true:search_path=pg_catalog, public, pg_temp',
        'consume_form_rate_limit:true:search_path=pg_catalog, public, pg_temp',
        'reserve_login_attempt:true:search_path=pg_catalog, public, pg_temp',
      ]);

      // Legacy racy functions must not exist
      const legacy = await runPsql(
        port,
        `
        SELECT count(*)
        FROM pg_proc p
        JOIN pg_namespace n ON n.oid = p.pronamespace
        WHERE n.nspname = 'public'
          AND p.proname IN ('check_login_rate_limit', 'record_failed_login');
        `
      );
      assert.equal(legacy.stdout, '0');

      for (const role of ['anon', 'authenticated', 'lowpriv_tester']) {
        for (const call of [
          `SELECT * FROM public.consume_form_rate_limit('b', 'h', 5, 600, 60);`,
          `SELECT * FROM public.reserve_login_attempt('b', 5, 900);`,
          `SELECT public.clear_login_attempts('b');`,
        ]) {
          const res = await runPsql(
            port,
            `BEGIN; SET LOCAL ROLE ${role}; ${call} COMMIT;`,
            { allowFailure: true }
          );
          assert.equal(res.ok, false, `${role} must be denied EXECUTE: ${call}`);
          assert.match(res.stderr, /permission denied/i);
        }
      }
    });

    await t.test('6. Admin logout upsert (ON CONFLICT DO UPDATE) and revocation cleanup as service_role', async () => {
      const upsertRes = await runPsql(
        port,
        `
        BEGIN;
        SET LOCAL ROLE service_role;
        INSERT INTO public.admin_revoked_sessions (jti, expires_at, revoked_at)
        VALUES ('jti-pg-1', now() + interval '8 hours', now())
        ON CONFLICT (jti) DO UPDATE SET expires_at = EXCLUDED.expires_at, revoked_at = EXCLUDED.revoked_at;

        INSERT INTO public.admin_revoked_sessions (jti, expires_at, revoked_at)
        VALUES ('jti-pg-1', now() + interval '8 hours', now())
        ON CONFLICT (jti) DO UPDATE SET expires_at = EXCLUDED.expires_at, revoked_at = EXCLUDED.revoked_at;

        INSERT INTO public.admin_revoked_sessions (jti, expires_at, revoked_at)
        VALUES ('jti-pg-expired', now() - interval '1 hour', now() - interval '9 hours');

        DELETE FROM public.admin_revoked_sessions WHERE expires_at < now();
        SELECT string_agg(jti, ',') FROM public.admin_revoked_sessions;
        COMMIT;
        `
      );
      assert.equal(upsertRes.stdout.split(/\r?\n/).pop(), 'jti-pg-1');
    });

    await t.test('7. Form & login rate-limit RPC behavior (window limit, duplicate cooldown, reset, and clear)', async () => {
      const dupCheck = await runPsql(
        port,
        `
        BEGIN;
        SET LOCAL ROLE service_role;
        SELECT allowed || '|' || reason FROM public.consume_form_rate_limit('bookings:pg-1', 'hash-a', 5, 600, 60);
        SELECT allowed || '|' || reason FROM public.consume_form_rate_limit('bookings:pg-1', 'hash-a', 5, 600, 60);
        SELECT allowed || '|' || reason FROM public.consume_form_rate_limit('bookings:pg-1', 'hash-b', 5, 600, 60);
        SELECT allowed || '|' || reason FROM public.consume_form_rate_limit('bookings:pg-1', 'hash-c', 5, 600, 60);
        SELECT allowed || '|' || reason FROM public.consume_form_rate_limit('bookings:pg-1', 'hash-d', 5, 600, 60);
        SELECT allowed || '|' || reason FROM public.consume_form_rate_limit('bookings:pg-1', 'hash-e', 5, 600, 60);
        SELECT allowed || '|' || reason FROM public.consume_form_rate_limit('bookings:pg-1', 'hash-f', 5, 600, 60);
        COMMIT;
        `
      );
      assert.deepEqual(dupCheck.stdout.split(/\r?\n/), [
        'true|ok',
        'false|duplicate',
        'true|ok',
        'true|ok',
        'true|ok',
        'true|ok',
        'false|rate_limit',
      ]);

      // Clear login attempts resets quota
      const clearRes = await runPsql(
        port,
        `
        BEGIN;
        SET LOCAL ROLE service_role;
        SELECT attempt_count FROM public.reserve_login_attempt('admin-login:pg-clear', 5, 900);
        SELECT attempt_count FROM public.reserve_login_attempt('admin-login:pg-clear', 5, 900);
        SELECT public.clear_login_attempts('admin-login:pg-clear');
        SELECT allowed || '|' || attempt_count FROM public.reserve_login_attempt('admin-login:pg-clear', 5, 900);
        COMMIT;
        `
      );
      const lines = clearRes.stdout.split(/\r?\n/);
      assert.equal(lines[0], '1');
      assert.equal(lines[1], '2');
      assert.equal(lines[lines.length - 1], 'true|1');
    });

    await t.test('8. Concurrent login attempts across 12 real PostgreSQL transactions strictly enforce 5-attempt limit', async () => {
      const bucket = 'admin-login:198.51.100.88';
      const parallelCalls = Array.from({ length: 12 }, () =>
        runPsql(
          port,
          `
          BEGIN;
          SET LOCAL ROLE service_role;
          SELECT allowed || '|' || retry_after_seconds || '|' || attempt_count
          FROM public.reserve_login_attempt('${bucket}', 5, 900);
          COMMIT;
          `
        )
      );

      const results = await Promise.all(parallelCalls);
      const parsed = results.map((r) => {
        const line = r.stdout.split(/\r?\n/).pop() || '';
        const [allowed, retry, count] = line.split('|');
        return { allowed: allowed === 'true' || allowed === 't', retry: Number(retry), count: Number(count) };
      });

      const allowedRows = parsed.filter((r) => r.allowed);
      const deniedRows = parsed.filter((r) => !r.allowed);

      assert.equal(allowedRows.length, 5, `Expected exactly 5 allowed concurrent reservations, got ${JSON.stringify(parsed)}`);
      assert.equal(deniedRows.length, 7, `Expected exactly 7 denied concurrent reservations, got ${JSON.stringify(parsed)}`);
      assert.deepEqual(
        allowedRows.map((r) => r.count).sort((a, b) => a - b),
        [1, 2, 3, 4, 5]
      );
      assert.ok(deniedRows.every((r) => r.count === 5 && r.retry >= 1));

      const dbCount = await runPsql(
        port,
        `SELECT attempt_count FROM public.rate_limit_buckets WHERE bucket_key = '${bucket}';`
      );
      assert.equal(dbCount.stdout, '5');
    });

    await t.test('9. Expired bucket cleanup respects ORDER BY expires_at LIMIT 50 FOR UPDATE SKIP LOCKED under concurrency', async () => {
      await runPsql(
        port,
        `
        DELETE FROM public.rate_limit_buckets;
        INSERT INTO public.rate_limit_buckets (bucket_key, window_start, attempt_count, expires_at)
        SELECT
          'expired-bucket-' || lpad(g::text, 3, '0'),
          now() - interval '2 hours',
          1,
          now() - make_interval(mins => (130 - g))
        FROM generate_series(1, 120) AS g;

        INSERT INTO public.rate_limit_buckets (bucket_key, window_start, attempt_count, expires_at)
        SELECT
          'active-bucket-' || g::text,
          now(),
          1,
          now() + interval '15 minutes'
        FROM generate_series(1, 5) AS g;
        `
      );

      // First trigger deletes exactly the 50 oldest expired buckets (120 -> 70), leaving active buckets intact
      await runPsql(
        port,
        `
        BEGIN;
        SET LOCAL ROLE service_role;
        SELECT * FROM public.consume_form_rate_limit('cleanup-trigger-1', 'h1', 5, 600, 60);
        COMMIT;
        `
      );

      const afterFirst = await runPsql(
        port,
        `
        SELECT
          (SELECT count(*) FROM public.rate_limit_buckets WHERE bucket_key LIKE 'expired-bucket-%')
          || '|' ||
          (SELECT min(bucket_key) FROM public.rate_limit_buckets WHERE bucket_key LIKE 'expired-bucket-%')
          || '|' ||
          (SELECT count(*) FROM public.rate_limit_buckets WHERE bucket_key LIKE 'active-bucket-%');
        `
      );
      // Oldest 50 had minutes 129..80 ago (keys 001..050), so smallest surviving expired key is 051
      assert.equal(afterFirst.stdout, '70|expired-bucket-051|5');

      // Run 4 concurrent cleanups across form & login RPCs simultaneously (70 remaining -> <= 20 or 0, zero lock failures)
      const concurrentCleanups = await Promise.all([
        runPsql(port, `BEGIN; SET LOCAL ROLE service_role; SELECT * FROM public.consume_form_rate_limit('cc-1', 'ha', 5, 600, 60); COMMIT;`),
        runPsql(port, `BEGIN; SET LOCAL ROLE service_role; SELECT * FROM public.consume_form_rate_limit('cc-2', 'hb', 5, 600, 60); COMMIT;`),
        runPsql(port, `BEGIN; SET LOCAL ROLE service_role; SELECT * FROM public.reserve_login_attempt('cc-login-1', 5, 900); COMMIT;`),
        runPsql(port, `BEGIN; SET LOCAL ROLE service_role; SELECT * FROM public.reserve_login_attempt('cc-login-2', 5, 900); COMMIT;`),
      ]);
      assert.equal(concurrentCleanups.length, 4);

      const afterConcurrent = await runPsql(
        port,
        `
        SELECT
          (SELECT count(*) FROM public.rate_limit_buckets WHERE bucket_key LIKE 'expired-bucket-%')
          || '|' ||
          (SELECT count(*) FROM public.rate_limit_buckets WHERE bucket_key LIKE 'active-bucket-%');
        `
      );
      const [remainingExpired, remainingActive] = afterConcurrent.stdout.split('|').map(Number);
      assert.equal(remainingActive, 5, 'Concurrent cleanup must never delete active buckets');
      assert.equal(remainingExpired, 0, '4 concurrent bounded cleanups of 50 should clear all 70 remaining expired rows');
    });
  } finally {
    try {
      execFileSync(PG_CTL_BIN, ['-D', pgData, '-m', 'immediate', '-w', 'stop'], { stdio: 'ignore' });
    } catch {
      // ignore if already stopped
    }
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});
