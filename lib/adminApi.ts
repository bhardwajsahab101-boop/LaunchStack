import 'server-only';
import { NextResponse } from 'next/server';
import { getAdminSession, verifyAdminCsrf, AdminSession } from './adminAuth';

export type SubmissionStatus = 'pending' | 'accepted' | 'rejected';

const ALLOWED_TRANSITIONS: Record<SubmissionStatus, ReadonlySet<SubmissionStatus>> = {
  pending: new Set(['accepted', 'rejected']),
  accepted: new Set(['rejected', 'pending']),
  rejected: new Set(['accepted', 'pending']),
};

export function isValidSubmissionStatus(value: unknown): value is SubmissionStatus {
  return value === 'pending' || value === 'accepted' || value === 'rejected';
}

export function isAllowedStatusTransition(
  currentStatus: SubmissionStatus,
  nextStatus: SubmissionStatus
): boolean {
  return ALLOWED_TRANSITIONS[currentStatus]?.has(nextStatus) ?? false;
}

export async function requireAdminRead(): Promise<
  { ok: true; session: AdminSession } | { ok: false; response: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }
  return { ok: true, session };
}

export async function requireAdminMutation(req: Request): Promise<
  { ok: true; session: AdminSession } | { ok: false; response: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }

  const csrf = verifyAdminCsrf(req);
  if (!csrf.valid) {
    return {
      ok: false,
      response: NextResponse.json({ error: csrf.reason || 'Forbidden' }, { status: 403 }),
    };
  }

  return { ok: true, session };
}
