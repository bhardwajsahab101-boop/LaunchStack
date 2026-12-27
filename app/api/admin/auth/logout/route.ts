import { NextRequest, NextResponse } from 'next/server';
import { destroyAdminSession, verifyAdminCsrf } from '@/lib/adminAuth';

export async function POST(req: NextRequest) {
  const csrf = verifyAdminCsrf(req);
  if (!csrf.valid) {
    return NextResponse.json({ ok: false, error: csrf.reason || 'Forbidden' }, { status: 403 });
  }

  const result = await destroyAdminSession();
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error || 'Unable to revoke session.' },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true });
}
