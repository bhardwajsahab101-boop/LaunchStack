import { NextRequest, NextResponse } from 'next/server';
import { connectToMongo } from '@/app/lib/mongodb';
import { BookingSubmissionModel } from '@/app/models/BookingSubmission';
import { appendJsonRecordSafe, isLocalJsonFallbackAllowed } from '@/lib/jsonFallback';
import {
  checkFormRateLimit,
  createPayloadHash,
  getClientIp,
} from '@/lib/rateLimit';
import { validateBookingInput } from '@/lib/validation';

type BookingSubmission = {
  id: string;
  name: string;
  email: string;
  mobile: string;
  projectType: string;
  message: string;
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

  const validation = validateBookingInput(rawBody as Record<string, unknown>);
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
  const payloadHash = createPayloadHash(data.email, data.projectType, data.message);
  const rateCheck = await checkFormRateLimit('bookings', clientIp, payloadHash);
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
      const created = await BookingSubmissionModel.create({
        name: data.name,
        email: data.email,
        mobile: data.mobile,
        projectType: data.projectType,
        message: data.message,
        status: 'pending',
        submittedAt: new Date(submittedAt),
      });
      recordId = String(created._id);
      persistedInMongo = true;
    } catch (err) {
      console.error('[Bookings API] MongoDB persistence failed:', err instanceof Error ? err.message : 'unknown');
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

  const submission: BookingSubmission = {
    id: recordId,
    name: data.name,
    email: data.email,
    mobile: data.mobile,
    projectType: data.projectType,
    message: data.message,
    status: 'pending',
    submittedAt,
  };

  if (!persistedInMongo && allowDevFallback) {
    const persistedInJson = appendJsonRecordSafe('bookings.json', submission);
    if (!persistedInJson) {
      return NextResponse.json(
        { ok: false, error: 'Unable to save consultation request locally.' },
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
