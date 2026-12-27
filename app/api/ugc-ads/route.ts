import { NextRequest, NextResponse } from 'next/server';
import { connectToMongo } from '@/app/lib/mongodb';
import { UgcAdBriefModel } from '@/app/models/UgcAdBrief';
import { appendJsonRecordSafe, isLocalJsonFallbackAllowed } from '@/lib/jsonFallback';
import { sendLeadNotification } from '@/lib/notifications';
import {
  checkFormRateLimit,
  createPayloadHash,
  getClientIp,
} from '@/lib/rateLimit';
import { validateUgcBriefInput } from '@/lib/validation';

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

  const validation = validateUgcBriefInput(rawBody as Record<string, unknown>);
  if (!validation.isValid || !validation.data) {
    if (validation.errors.spam) {
      return NextResponse.json({ ok: false, error: 'Submission rejected.' }, { status: 400 });
    }
    return NextResponse.json(
      {
        ok: false,
        error: 'Please correct the highlighted errors.',
        details: validation.errors,
      },
      { status: 400 }
    );
  }

  const data = validation.data;
  const clientIp = getClientIp(req.headers);
  const payloadHash = createPayloadHash(data.email, data.brandName, data.productDetails);
  const rateCheck = await checkFormRateLimit('ugc-ads', clientIp, payloadHash);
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
  let briefId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : String(Date.now());

  if (process.env.MONGODB_URI) {
    try {
      await connectToMongo();
      const created = await UgcAdBriefModel.create({
        ...data,
        status: 'pending',
        submittedAt: new Date(submittedAt),
      });
      briefId = String(created._id);
      persistedInMongo = true;
    } catch (err) {
      console.error('[UGC Ads API] MongoDB persistence failed:', err instanceof Error ? err.message : 'unknown');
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

  const record = {
    id: briefId,
    ...data,
    status: 'pending' as const,
    submittedAt,
  };

  if (!persistedInMongo && allowDevFallback) {
    const persistedInJson = appendJsonRecordSafe('ugc_ads.json', record);
    if (!persistedInJson) {
      return NextResponse.json(
        { ok: false, error: 'Unable to save UGC production brief locally.' },
        { status: 503 }
      );
    }
  }

  // Best-effort notification via Resend (non-blocking once persisted)
  try {
    await sendLeadNotification(
      {
        name: data.contactName,
        email: data.email,
        company: data.brandName,
        website: data.website,
        category: data.niche,
        package_interest: `${data.packageSelected} (${data.paymentPreference})`,
        budget: '$200 Starter Pack',
        project_details: [
          `Product: ${data.productDetails}`,
          `Target Audience: ${data.targetAudience}`,
          `Creative Requirements: ${data.creativeRequirements}`,
          `Ad Preferences: ${data.advertisingPreferences}`,
          data.referenceLinks ? `References: ${data.referenceLinks}` : '',
        ]
          .filter(Boolean)
          .join('\n\n'),
      },
      briefId
    );
  } catch (notifyErr) {
    console.warn('[UGC Ads API] Notification skipped:', notifyErr instanceof Error ? notifyErr.message : 'unknown');
  }

  return NextResponse.json(
    {
      ok: true,
      briefId,
      message: 'Your UGC production brief has been received. We will review your product and reply within 24 hours with invoice details.',
      fallback: !persistedInMongo,
    },
    { status: 201 }
  );
}
