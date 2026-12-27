import { NextRequest, NextResponse } from 'next/server';
import { validateInquiryInput } from '@/lib/validation';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { getSupabaseAdminClient, checkSupabaseConfig } from '@/lib/supabaseServer';
import { sendLeadNotification } from '@/lib/notifications';

export async function POST(req: NextRequest) {
  try {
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
      return NextResponse.json(
        { ok: false, error: 'Malformed JSON payload.' },
        { status: 400 }
      );
    }

    if (!rawBody || typeof rawBody !== 'object') {
      return NextResponse.json(
        { ok: false, error: 'Request body must be a valid JSON object.' },
        { status: 400 }
      );
    }

    const clientIp = getClientIp(req.headers);

    const validation = validateInquiryInput(rawBody as Record<string, unknown>);
    if (!validation.isValid || !validation.data) {
      if (validation.errors.spam) {
        return NextResponse.json(
          { ok: false, error: 'Submission rejected.' },
          { status: 400 }
        );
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

    const rateCheck = await checkRateLimit(clientIp, data.email, data.company, data.project_details);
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

    const supabaseConfig = checkSupabaseConfig();
    if (!supabaseConfig.isConfigured) {
      console.warn('[Contact API] Supabase is not configured.');
      return NextResponse.json(
        {
          ok: false,
          error: 'The inquiry storage service is temporarily unavailable.',
          configured: false,
        },
        { status: 503 }
      );
    }

    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json(
        { ok: false, error: 'Database service unavailable. Please try again shortly.' },
        { status: 503 }
      );
    }

    const userAgent = req.headers.get('user-agent')?.slice(0, 250) || null;

    const { data: insertedLead, error: dbError } = await supabase
      .from('leads')
      .insert({
        name: data.name,
        email: data.email,
        company: data.company,
        website: data.website,
        category: data.category,
        package_interest: data.package_interest,
        project_details: data.project_details,
        budget: data.budget,
        status: 'new',
        user_agent: userAgent,
      })
      .select('id, created_at')
      .single();

    if (dbError) {
      console.error('[Contact API] Supabase database insert error:', dbError.message);
      return NextResponse.json(
        {
          ok: false,
          error: 'We were unable to save your inquiry to our database. Please contact us directly or try again later.',
        },
        { status: 500 }
      );
    }

    const leadId = insertedLead?.id || 'unknown';

    try {
      const notificationResult = await sendLeadNotification(data, leadId);
      if (notificationResult.sent) {
        console.info(
          `[Contact API] Notification email accepted (Message ID: ${notificationResult.messageId}) for lead ID: ${leadId}`
        );
      } else {
        console.warn(
          `[Contact API] Notification email skipped/failed (Status: ${notificationResult.statusCode || 'N/A'}), lead ${leadId} saved.`
        );
      }
    } catch (notifyErr) {
      const notifyErrMsg = notifyErr instanceof Error ? notifyErr.message : 'Unknown notification error';
      console.warn(`[Contact API] Unexpected notification error for lead ${leadId}: ${notifyErrMsg}`);
    }

    return NextResponse.json(
      {
        ok: true,
        message: 'Your inquiry has been submitted successfully! We will review your product and respond within 24 business hours.',
        leadId,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown server error';
    console.error('[Contact API] Unhandled server error in contact API:', message);
    return NextResponse.json(
      { ok: false, error: 'An unexpected server error occurred. Please try again later.' },
      { status: 500 }
    );
  }
}
