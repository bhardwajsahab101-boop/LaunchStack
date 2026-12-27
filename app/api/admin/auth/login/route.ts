import { NextRequest, NextResponse } from 'next/server';
import {
  checkAdminEnvConfig,
  createAdminSession,
  verifyAdminCredentials,
  verifyAdminCsrf,
} from '@/lib/adminAuth';
import {
  clearLoginAttempts,
  getClientIp,
  reserveLoginAttempt,
} from '@/lib/rateLimit';

export async function POST(req: NextRequest) {
  const envStatus = checkAdminEnvConfig();
  if (!envStatus.configured) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Admin authentication is not configured on the server.',
      },
      { status: 503 }
    );
  }

  const csrf = verifyAdminCsrf(req);
  if (!csrf.valid) {
    return NextResponse.json({ ok: false, error: csrf.reason || 'Forbidden' }, { status: 403 });
  }

  const clientIp = getClientIp(req.headers);
  const rateLimit = await reserveLoginAttempt(clientIp);
  if (!rateLimit.isAllowed) {
    return NextResponse.json(
      { ok: false, error: rateLimit.message },
      {
        status: rateLimit.status,
        headers: rateLimit.retryAfterSeconds
          ? { 'Retry-After': String(rateLimit.retryAfterSeconds) }
          : undefined,
      }
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = (await req.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json({ ok: false, error: 'Malformed JSON payload.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!email || !password) {
    return NextResponse.json(
      { ok: false, error: 'Email and password are required.' },
      { status: 400 }
    );
  }

  const isValid = await verifyAdminCredentials(email, password);
  if (!isValid) {
    return NextResponse.json(
      { ok: false, error: 'Invalid credentials.' },
      { status: 401 }
    );
  }

  await clearLoginAttempts(clientIp);
  const { expiresAt } = await createAdminSession(email);

  return NextResponse.json({
    ok: true,
    user: { email: email.toLowerCase(), expiresAt },
  });
}
