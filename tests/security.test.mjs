import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, execFileSync } from 'node:child_process';
import bcrypt from 'bcryptjs';

const REPO_DIR = process.cwd();
const NEXT_BIN = path.join(REPO_DIR, 'node_modules', 'next', 'dist', 'bin', 'next');

const MIGRATION_PATH = path.join(REPO_DIR, 'supabase', 'migrations', '20261227_security_tables.sql');

function parseRevokedSessionsServiceGrants(sql) {
  const match = sql.match(
    /grant\s+([a-z,\s]+?)\s+on\s+table\s+public\.admin_revoked_sessions\s+to\s+service_role\s*;/i
  );
  if (!match) return new Set();
  return new Set(
    match[1]
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );
}

function createMockSupabaseServer(migrationSql) {
  const revokedSessions = new Map();
  const rateBuckets = new Map();
  const revokedServiceGrants = parseRevokedSessionsServiceGrants(migrationSql);
  const failingRpcs = new Set();
  let failMode = false;
  let sawMergeDuplicatesUpsert = false;

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const rawBody = Buffer.concat(chunks).toString('utf8');
    const body = rawBody ? JSON.parse(rawBody) : {};

    const sendJson = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
    };

    if (failMode) {
      return sendJson(503, { message: 'Simulated Supabase outage' });
    }

    if (url.pathname.startsWith('/rest/v1/rpc/')) {
      const rpcName = url.pathname.slice('/rest/v1/rpc/'.length);
      if (failingRpcs.has(rpcName)) {
        return sendJson(500, {
          code: 'XX000',
          message: `simulated internal postgres failure in ${rpcName}`,
        });
      }
    }

    // admin_revoked_sessions REST API
    if (url.pathname === '/rest/v1/admin_revoked_sessions') {
      if (req.method === 'GET') {
        if (!revokedServiceGrants.has('select')) {
          return sendJson(403, { code: '42501', message: 'permission denied for table admin_revoked_sessions' });
        }
        const jtiParam = url.searchParams.get('jti');
        const jti = jtiParam?.startsWith('eq.') ? jtiParam.slice(3) : null;
        const found = jti && revokedSessions.has(jti) ? [revokedSessions.get(jti)] : [];
        // maybeSingle expects either object (with vnd.pgrst.object+json) or array
        const accept = req.headers.accept || '';
        if (accept.includes('application/vnd.pgrst.object+json')) {
          if (found.length === 0) {
            return sendJson(406, { code: 'PGRST116', message: 'The result contains 0 rows' });
          }
          return sendJson(200, found[0]);
        }
        return sendJson(200, found);
      }

      if (req.method === 'POST') {
        const preferHeader = String(req.headers.prefer || '');
        if (!revokedServiceGrants.has('insert')) {
          return sendJson(403, { code: '42501', message: 'permission denied for table admin_revoked_sessions' });
        }
        if (preferHeader.includes('resolution=merge-duplicates')) {
          sawMergeDuplicatesUpsert = true;
          if (!revokedServiceGrants.has('update')) {
            return sendJson(403, {
              code: '42501',
              message: 'permission denied for table admin_revoked_sessions',
            });
          }
        }
        const rows = Array.isArray(body) ? body : [body];
        for (const row of rows) {
          revokedSessions.set(row.jti, row);
        }
        return sendJson(201, rows);
      }

      if (req.method === 'DELETE') {
        if (!revokedServiceGrants.has('delete')) {
          return sendJson(403, { code: '42501', message: 'permission denied for table admin_revoked_sessions' });
        }
        const expParam = url.searchParams.get('expires_at');
        if (expParam?.startsWith('lt.')) {
          const cutoff = new Date(expParam.slice(3)).getTime();
          for (const [k, v] of revokedSessions.entries()) {
            if (new Date(v.expires_at).getTime() < cutoff) {
              revokedSessions.delete(k);
            }
          }
        }
        return sendJson(200, []);
      }
    }

    // RPC: consume_form_rate_limit
    if (url.pathname === '/rest/v1/rpc/consume_form_rate_limit' && req.method === 'POST') {
      const now = Date.now();
      const key = body.p_bucket_key;
      const maxAttempts = body.p_max_attempts;
      const windowMs = body.p_window_seconds * 1000;
      const cooldownMs = body.p_cooldown_seconds * 1000;
      const payloadHash = body.p_payload_hash;

      let row = rateBuckets.get(key);
      if (!row || now >= row.windowStart + windowMs) {
        row = { windowStart: now, attemptCount: 0, lastPayloadHash: null, lastSubmissionAt: null };
      }

      if (row.attemptCount >= maxAttempts) {
        const retry = Math.max(1, Math.ceil((row.windowStart + windowMs - now) / 1000));
        return sendJson(200, [{ allowed: false, reason: 'rate_limit', retry_after_seconds: retry, remaining: 0 }]);
      }

      if (payloadHash && row.lastPayloadHash === payloadHash && row.lastSubmissionAt && now < row.lastSubmissionAt + cooldownMs) {
        const retry = Math.max(1, Math.ceil((row.lastSubmissionAt + cooldownMs - now) / 1000));
        return sendJson(200, [{ allowed: false, reason: 'duplicate', retry_after_seconds: retry, remaining: maxAttempts - row.attemptCount }]);
      }

      row.attemptCount += 1;
      row.lastPayloadHash = payloadHash;
      row.lastSubmissionAt = now;
      rateBuckets.set(key, row);

      return sendJson(200, [{ allowed: true, reason: 'ok', retry_after_seconds: 0, remaining: maxAttempts - row.attemptCount }]);
    }

    // RPC: reserve_login_attempt
    if (url.pathname === '/rest/v1/rpc/reserve_login_attempt' && req.method === 'POST') {
      const now = Date.now();
      const key = body.p_bucket_key;
      const maxAttempts = body.p_max_attempts;
      const windowMs = body.p_window_seconds * 1000;

      let row = rateBuckets.get(key);
      if (!row || now >= row.windowStart + windowMs) {
        row = { windowStart: now, attemptCount: 0 };
      }

      if (row.attemptCount >= maxAttempts) {
        const retry = Math.max(1, Math.ceil((row.windowStart + windowMs - now) / 1000));
        return sendJson(200, [{ allowed: false, retry_after_seconds: retry, attempt_count: row.attemptCount }]);
      }

      row.attemptCount += 1;
      rateBuckets.set(key, row);

      return sendJson(200, [{ allowed: true, retry_after_seconds: 0, attempt_count: row.attemptCount }]);
    }

    // RPC: clear_login_attempts
    if (url.pathname === '/rest/v1/rpc/clear_login_attempts' && req.method === 'POST') {
      rateBuckets.delete(body.p_bucket_key);
      return sendJson(200, null);
    }

    return sendJson(404, { message: `Unhandled mock Supabase route: ${url.pathname}` });
  });

  return {
    server,
    setFailMode: (v) => { failMode = v; },
    setFailingRpc: (name, enabled) => {
      if (enabled) failingRpcs.add(name);
      else failingRpcs.delete(name);
    },
    clearAll: () => {
      revokedSessions.clear();
      rateBuckets.clear();
      failingRpcs.clear();
    },
    getRevokedCount: () => revokedSessions.size,
    didSeeMergeDuplicatesUpsert: () => sawMergeDuplicatesUpsert,
  };
}

async function waitForServer(baseUrl, timeoutMs = 30000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${baseUrl}/robots.txt`);
      if (res.status === 200) return;
    } catch {
      // ignore until ready
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Server at ${baseUrl} did not become ready within ${timeoutMs}ms`);
}

async function startNextServer({ mode, port, extraEnv }) {
  const args = [NEXT_BIN, mode, '-p', String(port), '-H', '127.0.0.1'];
  const childEnv = {
    ...process.env,
    NODE_ENV: mode === 'dev' ? 'development' : 'production',
    ...extraEnv,
  };

  const proc = spawn('node', args, {
    cwd: REPO_DIR,
    env: childEnv,
    stdio: 'ignore',
  });

  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    await waitForServer(baseUrl, mode === 'dev' ? 60000 : 30000);
  } catch (err) {
    await stopNextServer(proc);
    throw err;
  }
  return { proc, baseUrl };
}

async function stopNextServer(proc) {
  if (!proc || proc.killed || !proc.pid) return;
  if (process.platform === 'win32') {
    try {
      execFileSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
    } catch {
      // process may have already exited
    }
    return;
  }
  proc.kill('SIGTERM');
  await new Promise((resolve) => {
    const timer = setTimeout(resolve, 4000);
    proc.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

test('Phase 4 Production Security & Reliability Suite', { timeout: 180000 }, async (t) => {
  const testPassword = 'Phase4-Test-Password-2026!';
  const testHash = bcrypt.hashSync(testPassword, 10);
  const testSecret = 'phase4-session-secret-key-min-32-characters!';
  const testEmail = 'security-qa@launchstack.in';

  // Backup data/*.json so dev fallback tests never pollute local files
  const dataDir = path.join(REPO_DIR, 'data');
  const backupDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ls_p4_bak_'));
  const jsonFiles = ['bookings.json', 'school_trials.json', 'ugc_ads.json'];
  const existed = new Set();
  for (const f of jsonFiles) {
    const src = path.join(dataDir, f);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(backupDir, f));
      existed.add(f);
    }
  }

  const migrationSql = fs.readFileSync(MIGRATION_PATH, 'utf8');
  const mockSupabase = createMockSupabaseServer(migrationSql);
  mockSupabase.server.keepAliveTimeout = 50;
  await new Promise((resolve) => mockSupabase.server.listen(0, '127.0.0.1', resolve));
  const mockAddr = mockSupabase.server.address();
  const mockSupabaseUrl = `http://127.0.0.1:${mockAddr.port}`;

  const sharedProdEnv = {
    ADMIN_EMAIL: testEmail,
    ADMIN_PASSWORD_HASH: testHash,
    ADMIN_SESSION_SECRET: testSecret,
    SUPABASE_URL: mockSupabaseUrl,
    NEXT_PUBLIC_SUPABASE_URL: mockSupabaseUrl,
    SUPABASE_SERVICE_ROLE_KEY: 'test-service-role-key',
    MONGODB_URI: '',
  };

  let instA;
  let instB;
  let instMongoFail;
  let instDev;

  try {
    instA = await startNextServer({ mode: 'start', port: 3111, extraEnv: sharedProdEnv });
    instB = await startNextServer({ mode: 'start', port: 3112, extraEnv: sharedProdEnv });

    await t.test('1. Production MongoDB unavailable returns 503 on public write routes (no JSON fallback)', async () => {
      mockSupabase.clearAll();

      const cases = [
        [
          '/api/bookings',
          {
            name: 'P4 Booking',
            email: 'p4-book@launchstack.in',
            mobile: '+91 99999 00001',
            projectType: 'Startup MVP',
            message: 'Testing production Mongo unavailable returns 503.',
          },
        ],
        [
          '/api/school-os/trial',
          {
            name: 'P4 Principal',
            school: 'P4 Academy',
            mobile: '+91 99999 00002',
            plan: 'Standard K-12 Campus Plan',
          },
        ],
        [
          '/api/ugc-ads',
          {
            brandName: 'P4 Skincare',
            contactName: 'P4 Marketer',
            email: 'p4-ugc@launchstack.in',
            website: 'https://p4skincare.com',
            productDetails: 'Hydrating serum for production persistence test.',
            targetAudience: 'US skincare buyers aged 25-40.',
            creativeRequirements: '3 hooks with 48-72h turnaround.',
          },
        ],
      ];

      for (const [route, payload] of cases) {
        const res = await fetch(`${instA.baseUrl}${route}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.1' },
          body: JSON.stringify(payload),
        });
        assert.equal(res.status, 503, `${route} should return 503 when MONGODB_URI is missing in production`);
        const json = await res.json();
        assert.equal(json.ok, false);
      }
    });

    await t.test('2. Production MongoDB write failure returns 503 (never falls back to JSON)', async () => {
      mockSupabase.clearAll();
      instMongoFail = await startNextServer({
        mode: 'start',
        port: 3113,
        extraEnv: {
          ...sharedProdEnv,
          MONGODB_URI: 'mongodb://127.0.0.1:19999/launchstack_test?serverSelectionTimeoutMS=400&connectTimeoutMS=400',
        },
      });

      const res = await fetch(`${instMongoFail.baseUrl}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.2' },
        body: JSON.stringify({
          name: 'P4 Write Fail',
          email: 'p4-fail@launchstack.in',
          mobile: '+91 99999 00003',
          projectType: 'SaaS Application',
          message: 'Testing production Mongo write failure returns 503.',
        }),
      });
      assert.equal(res.status, 503);
      const body = await res.json();
      assert.equal(body.ok, false);
      assert.ok(!JSON.stringify(body).includes('19999'), 'Must not leak internal Mongo URI in response');

      await stopNextServer(instMongoFail);
      instMongoFail = null;
    });

    await t.test('3. CSRF missing origin, null origin, mismatched origin, and missing header are rejected with 403', async () => {
      mockSupabase.clearAll();
      const loginPayload = JSON.stringify({ email: testEmail, password: testPassword });

      // Missing Origin and Referer
      const noOrigin = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
        body: loginPayload,
      });
      assert.equal(noOrigin.status, 403);

      // Null Origin
      const nullOrigin = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest', Origin: 'null' },
        body: loginPayload,
      });
      assert.equal(nullOrigin.status, 403);

      // Mismatched Origin
      const badOrigin = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest', Origin: 'https://evil.example' },
        body: loginPayload,
      });
      assert.equal(badOrigin.status, 403);

      // Mismatched Referer
      const badReferer = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest', Referer: 'https://evil.example/attack' },
        body: loginPayload,
      });
      assert.equal(badReferer.status, 403);

      // Missing X-Requested-With
      const noXhr = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: instA.baseUrl },
        body: loginPayload,
      });
      assert.equal(noXhr.status, 403);
    });

    await t.test('4. Production admin read & update return 503 when MongoDB is unavailable', async () => {
      mockSupabase.clearAll();
      const loginRes = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          Origin: instA.baseUrl,
          'x-forwarded-for': '10.0.0.3',
        },
        body: JSON.stringify({ email: testEmail, password: testPassword }),
      });
      assert.equal(loginRes.status, 200);
      const cookie = (loginRes.headers.get('set-cookie') || '').split(';')[0];
      assert.ok(cookie.startsWith('launchstack_admin_session='));

      for (const route of ['/api/admin/bookings', '/api/admin/school-trials', '/api/admin/ugc-ads']) {
        const getRes = await fetch(`${instA.baseUrl}${route}`, { headers: { Cookie: cookie } });
        assert.equal(getRes.status, 503, `GET ${route} must return 503 when MongoDB is unavailable in production`);

        const patchRes = await fetch(`${instA.baseUrl}${route}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            Origin: instA.baseUrl,
            Cookie: cookie,
          },
          body: JSON.stringify({ id: '65f000000000000000000001', status: 'accepted' }),
        });
        assert.equal(patchRes.status, 503, `PATCH ${route} must return 503 when MongoDB is unavailable in production`);
      }
    });

    await t.test('5. Copied JWT rejected on second instance (401) & after cold-start restart (401) post logout', async () => {
      mockSupabase.clearAll();
      const loginRes = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          Origin: instA.baseUrl,
          'x-forwarded-for': '10.0.0.4',
        },
        body: JSON.stringify({ email: testEmail, password: testPassword }),
      });
      assert.equal(loginRes.status, 200);
      const copiedCookie = (loginRes.headers.get('set-cookie') || '').split(';')[0];

      // Valid on Instance B before logout
      const beforeLogoutB = await fetch(`${instB.baseUrl}/api/admin/auth/session`, {
        headers: { Cookie: copiedCookie },
      });
      assert.equal(beforeLogoutB.status, 200);

      // Logout on Instance A
      const logoutRes = await fetch(`${instA.baseUrl}/api/admin/auth/logout`, {
        method: 'POST',
        headers: {
          Cookie: copiedCookie,
          'X-Requested-With': 'XMLHttpRequest',
          Origin: instA.baseUrl,
        },
      });
      assert.equal(logoutRes.status, 200);
      assert.ok(mockSupabase.getRevokedCount() >= 1);

      // Replay copied JWT on Instance B -> 401
      const afterLogoutB = await fetch(`${instB.baseUrl}/api/admin/auth/session`, {
        headers: { Cookie: copiedCookie },
      });
      assert.equal(afterLogoutB.status, 401);

      const apiAfterLogoutB = await fetch(`${instB.baseUrl}/api/admin/bookings`, {
        headers: { Cookie: copiedCookie },
      });
      assert.equal(apiAfterLogoutB.status, 401);

      // Simulate cold start: restart Instance B into fresh process
      await stopNextServer(instB);
      instB = await startNextServer({ mode: 'start', port: 3112, extraEnv: sharedProdEnv });

      const afterColdStartB = await fetch(`${instB.baseUrl}/api/admin/auth/session`, {
        headers: { Cookie: copiedCookie },
      });
      assert.equal(afterColdStartB.status, 401);
    });

    await t.test('6. Supabase revocation store unavailable fails closed (401 on session, 503 on logout & login)', async () => {
      mockSupabase.clearAll();
      const loginRes = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          Origin: instA.baseUrl,
          'x-forwarded-for': '10.0.0.5',
        },
        body: JSON.stringify({ email: testEmail, password: testPassword }),
      });
      assert.equal(loginRes.status, 200);
      const validCookie = (loginRes.headers.get('set-cookie') || '').split(';')[0];

      // Simulate Supabase outage
      mockSupabase.setFailMode(true);

      const sessionRes = await fetch(`${instA.baseUrl}/api/admin/auth/session`, {
        headers: { Cookie: validCookie },
      });
      assert.equal(sessionRes.status, 401, 'Must fail closed when revocation store is unavailable');

      const adminApiRes = await fetch(`${instA.baseUrl}/api/admin/bookings`, {
        headers: { Cookie: validCookie },
      });
      assert.equal(adminApiRes.status, 401);

      const logoutRes = await fetch(`${instA.baseUrl}/api/admin/auth/logout`, {
        method: 'POST',
        headers: {
          Cookie: validCookie,
          'X-Requested-With': 'XMLHttpRequest',
          Origin: instA.baseUrl,
        },
      });
      assert.equal(logoutRes.status, 503);

      const blockedLoginRes = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          Origin: instA.baseUrl,
          'x-forwarded-for': '10.0.0.5',
        },
        body: JSON.stringify({ email: testEmail, password: testPassword }),
      });
      assert.equal(blockedLoginRes.status, 503, 'Admin login must fail closed when shared rate limiter is unavailable');

      mockSupabase.setFailMode(false);
    });

    await t.test('7. Shared rate-limit counter works across separate instances (login + public forms)', async () => {
      mockSupabase.clearAll();
      const attackerIp = '203.0.113.50';

      // 3 failed logins on Instance A + 2 failed logins on Instance B = 5
      for (let i = 0; i < 5; i++) {
        const target = i < 3 ? instA.baseUrl : instB.baseUrl;
        const res = await fetch(`${target}/api/admin/auth/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            Origin: target,
            'x-forwarded-for': attackerIp,
          },
          body: JSON.stringify({ email: testEmail, password: 'wrong-password' }),
        });
        assert.equal(res.status, 401);
      }

      // 6th attempt on Instance B (even with valid password!) must be blocked with 429
      const blocked = await fetch(`${instB.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          Origin: instB.baseUrl,
          'x-forwarded-for': attackerIp,
        },
        body: JSON.stringify({ email: testEmail, password: testPassword }),
      });
      assert.equal(blocked.status, 429);

      // Form rate limit across Instance A (3x) and Instance B (2x) -> 6th returns 429
      const formIp = '203.0.113.51';
      for (let i = 0; i < 5; i++) {
        const target = i < 3 ? instA.baseUrl : instB.baseUrl;
        const res = await fetch(`${target}/api/bookings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-forwarded-for': formIp },
          body: JSON.stringify({
            name: `User ${i}`,
            email: `user${i}@launchstack.in`,
            mobile: '+91 99999 00009',
            projectType: 'Startup MVP',
            message: `Unique shared rate limit test payload ${i}.`,
          }),
        });
        assert.equal(res.status, 503); // Passed rate limit, reached MongoDB unavailable check
      }

      const sixthForm = await fetch(`${instB.baseUrl}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': formIp },
        body: JSON.stringify({
          name: 'User 6',
          email: 'user6@launchstack.in',
          mobile: '+91 99999 00009',
          projectType: 'Startup MVP',
          message: 'Sixth submission should hit 429 across instances.',
        }),
      });
      assert.equal(sixthForm.status, 429);
    });

    await t.test('8. Atomic rate limit blocks concurrent request burst beyond limit', async () => {
      mockSupabase.clearAll();
      const burstIp = '203.0.113.77';

      const responses = await Promise.all(
        Array.from({ length: 10 }, (_, idx) =>
          fetch(`${idx % 2 === 0 ? instA.baseUrl : instB.baseUrl}/api/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-forwarded-for': burstIp },
            body: JSON.stringify({
              name: `Burst ${idx}`,
              email: `burst${idx}@launchstack.in`,
              mobile: '+91 99999 10000',
              projectType: 'Startup MVP',
              message: `Concurrent burst request payload number ${idx}.`,
            }),
          })
        )
      );

      const statuses = responses.map((r) => r.status);
      const passedRateLimit = statuses.filter((s) => s === 503).length;
      const rateLimited = statuses.filter((s) => s === 429).length;

      assert.equal(passedRateLimit, 5, `Expected exactly 5 requests to pass rate limit, got ${statuses.join(',')}`);
      assert.equal(rateLimited, 5, `Expected 5 concurrent requests to receive 429, got ${statuses.join(',')}`);
    });

    await t.test('9. Development JSON fallback continues to work in NODE_ENV=development', async () => {
      mockSupabase.clearAll();
      instDev = await startNextServer({
        mode: 'dev',
        port: 3114,
        extraEnv: {
          ADMIN_EMAIL: testEmail,
          ADMIN_PASSWORD_HASH: testHash,
          ADMIN_SESSION_SECRET: testSecret,
          SUPABASE_URL: '',
          NEXT_PUBLIC_SUPABASE_URL: '',
          SUPABASE_SERVICE_ROLE_KEY: '',
          MONGODB_URI: '',
          NEXT_TEST_DIST_DIR: '.next-test-dev',
        },
      });

      const res = await fetch(`${instDev.baseUrl}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '127.0.0.1' },
        body: JSON.stringify({
          name: 'Dev Fallback User',
          email: 'dev-fallback@launchstack.in',
          mobile: '+91 99999 20000',
          projectType: 'Startup MVP',
          message: 'Verifying development JSON fallback still works cleanly.',
        }),
      });
      assert.equal(res.status, 201);
      const json = await res.json();
      assert.equal(json.ok, true);
      assert.equal(json.fallback, true);
    });

    await t.test('10. SQL migration grants UPDATE for upsert, hardens search_path & cleanup, and revokes direct rate_limit_buckets access', async () => {
      const grants = parseRevokedSessionsServiceGrants(migrationSql);
      for (const perm of ['select', 'insert', 'update', 'delete']) {
        assert.ok(grants.has(perm), `admin_revoked_sessions service_role must grant ${perm}`);
      }
      assert.ok(
        mockSupabase.didSeeMergeDuplicatesUpsert(),
        'Logout .upsert(..., { onConflict: "jti" }) must send Prefer: resolution=merge-duplicates so UPDATE grant is exercised'
      );

      assert.match(
        migrationSql,
        /revoke all on table public\.rate_limit_buckets from public, anon, authenticated, service_role;/i
      );
      assert.doesNotMatch(
        migrationSql,
        /grant\s+[^;]*on\s+table\s+public\.rate_limit_buckets\s+to\s+service_role/i
      );

      const searchPathMatches = migrationSql.match(/set\s+search_path\s*=\s*pg_catalog,\s*public,\s*pg_temp/gi) || [];
      assert.equal(searchPathMatches.length, 3, 'All 3 SECURITY DEFINER RPCs must set search_path = pg_catalog, public, pg_temp');

      assert.match(migrationSql, /create or replace function public\.reserve_login_attempt/i);
      assert.doesNotMatch(migrationSql, /create or replace function public\.check_login_rate_limit/i);
      assert.doesNotMatch(migrationSql, /create or replace function public\.record_failed_login/i);

      assert.match(
        migrationSql,
        /where\s+expires_at\s*<\s*v_now[\s\S]*order\s+by\s+expires_at[\s\S]*limit\s+50[\s\S]*for\s+update\s+skip\s+locked/i
      );
    });

    await t.test('11. Production reserve_login_attempt RPC failure fails closed with 503 & valid login clears failed attempts', async () => {
      mockSupabase.clearAll();
      mockSupabase.setFailingRpc('reserve_login_attempt', true);

      const failRes = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          Origin: instA.baseUrl,
          'x-forwarded-for': '203.0.113.99',
        },
        body: JSON.stringify({ email: testEmail, password: 'wrong-password' }),
      });

      mockSupabase.setFailingRpc('reserve_login_attempt', false);

      assert.equal(failRes.status, 503, 'Production login must fail closed with 503 if reserve_login_attempt RPC fails');
      const body = await failRes.json();
      assert.equal(body.ok, false);
      assert.equal(body.error, 'Authentication abuse protection unavailable. Please try again shortly.');
      assert.ok(!JSON.stringify(body).includes('simulated internal postgres failure'));

      // 4 failed attempts followed by 1 valid login clears attempts, allowing 5 more attempts before 429
      const validIp = '203.0.113.100';
      for (let i = 0; i < 4; i++) {
        const res = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            Origin: instA.baseUrl,
            'x-forwarded-for': validIp,
          },
          body: JSON.stringify({ email: testEmail, password: 'wrong-password' }),
        });
        assert.equal(res.status, 401);
      }

      const okRes = await fetch(`${instB.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          Origin: instB.baseUrl,
          'x-forwarded-for': validIp,
        },
        body: JSON.stringify({ email: testEmail, password: testPassword }),
      });
      assert.equal(okRes.status, 200);

      // Should have full fresh quota again after clear_login_attempts
      const nextWrong = await fetch(`${instA.baseUrl}/api/admin/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          Origin: instA.baseUrl,
          'x-forwarded-for': validIp,
        },
        body: JSON.stringify({ email: testEmail, password: 'wrong-password' }),
      });
      assert.equal(nextWrong.status, 401);
    });

    await t.test('12. Concurrent login burst across instances cannot bypass 5-attempt limit', async () => {
      mockSupabase.clearAll();
      const burstLoginIp = '203.0.113.105';

      const responses = await Promise.all(
        Array.from({ length: 10 }, (_, idx) => {
          const target = idx % 2 === 0 ? instA.baseUrl : instB.baseUrl;
          return fetch(`${target}/api/admin/auth/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Requested-With': 'XMLHttpRequest',
              Origin: target,
              'x-forwarded-for': burstLoginIp,
            },
            body: JSON.stringify({ email: testEmail, password: 'wrong-password' }),
          });
        })
      );

      const statuses = responses.map((r) => r.status);
      assert.equal(statuses.filter((s) => s === 401).length, 5, `Expected 5 401s, got ${statuses.join(',')}`);
      assert.equal(statuses.filter((s) => s === 429).length, 5, `Expected 5 429s, got ${statuses.join(',')}`);
    });
  } finally {
    await Promise.all([
      stopNextServer(instA),
      stopNextServer(instB),
      stopNextServer(instMongoFail),
      stopNextServer(instDev),
    ]);
    mockSupabase.server.closeAllConnections?.();
    mockSupabase.server.close();
    mockSupabase.server.unref();

    // Restore original data/*.json
    for (const f of jsonFiles) {
      const target = path.join(dataDir, f);
      const bak = path.join(backupDir, f);
      if (existed.has(f) && fs.existsSync(bak)) {
        fs.copyFileSync(bak, target);
      } else if (!existed.has(f) && fs.existsSync(target)) {
        fs.unlinkSync(target);
      }
    }
    fs.rmSync(backupDir, { recursive: true, force: true });
    fs.rmSync(path.join(REPO_DIR, '.next-test-dev'), { recursive: true, force: true });
  }
});
