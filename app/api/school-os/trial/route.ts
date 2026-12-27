import { NextRequest, NextResponse } from 'next/server';
import { connectToMongo } from '@/app/lib/mongodb';
import { SchoolTrialModel } from '@/app/models/SchoolTrial';
import { appendJsonRecordSafe, isLocalJsonFallbackAllowed } from '@/lib/jsonFallback';
import {
  checkFormRateLimit,
  createPayloadHash,
  getClientIp,
} from '@/lib/rateLimit';
import { validateSchoolTrialInput } from '@/lib/validation';

type SchoolTrialSubmission = {
  id: string;
  name: string;
  school: string;
  mobile: string;
  plan: string;
  status: 'pending' | 'accepted' | 'rejected';
  submittedAt: string;
};

export async function POST(req: NextRequest) {
  const contentType = req.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return NextResponse.json(
      { ok: false, error: 'Invalid content type. Expected application/json.' },
      { status: 415 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Malformed JSON payload.' }, { status: 400 });
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return NextResponse.json({ ok: false, error: 'Request body must be a JSON object.' }, { status: 400 });
  }

  const validation = validateSchoolTrialInput(rawBody as Record<string, unknown>);
  if (!validation.isValid || !validation.data) {
    if (validation.errors.spam) {
      return NextResponse.json({ ok: false, error: 'Submission rejected.' }, { status: 400 });
    }
    return NextResponse.json(
      {
        ok: false,
        error: 'Please correct the highlighted fields.',
        details: validation.errors,
      },
      { status: 400 }
    );
  }

  const data = validation.data;
  const clientIp = getClientIp(req.headers);
  const payloadHash = createPayloadHash(data.mobile, data.school, data.plan);
  const rateCheck = await checkFormRateLimit('school-trials', clientIp, payloadHash);
  if (!rateCheck.isAllowed) {
    return NextResponse.json(
      { ok: false, error: rateCheck.message },
      {
        status: rateCheck.status,
        headers: rateCheck.retryAfterSeconds
          ? { 'Retry-After': String(rateCheck.retryAfterSeconds) }
          : undefined,
      }
    );
  }

  const allowDevFallback = isLocalJsonFallbackAllowed();
  const submittedAt = new Date().toISOString();
  let persistedInMongo = false;
  let recordId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : String(Date.now());

  if (process.env.MONGODB_URI) {
    try {
      await connectToMongo();
      const created = await SchoolTrialModel.create({
        name: data.name,
        school: data.school,
        mobile: data.mobile,
        plan: data.plan,
        status: 'pending',
        submittedAt: new Date(submittedAt),
      });
      recordId = String(created._id);
      persistedInMongo = true;
    } catch (err) {
      console.error('[School Trial API] MongoDB persistence failed:', err instanceof Error ? err.message : 'unknown');
    }
  }

  if (!persistedInMongo && !allowDevFallback) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Database service unavailable. Please try again later or email official.launchstack@gmail.com.',
      },
      { status: 503 }
    );
  }

  const submission: SchoolTrialSubmission = {
    id: recordId,
    name: data.name,
    school: data.school,
    mobile: data.mobile,
    plan: data.plan,
    status: 'pending',
    submittedAt,
  };

  if (!persistedInMongo && allowDevFallback) {
    const persistedInJson = appendJsonRecordSafe('school_trials.json', submission);
    if (!persistedInJson) {
      return NextResponse.json(
        { ok: false, error: 'Unable to save SchoolOS demo request locally.' },
        { status: 503 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      id: recordId,
      submission,
      fallback: !persistedInMongo,
    },
    { status: 201 }
  );
}
