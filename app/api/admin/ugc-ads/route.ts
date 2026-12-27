import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToMongo } from '@/app/lib/mongodb';
import { UgcAdBriefModel } from '@/app/models/UgcAdBrief';
import {
  isAllowedStatusTransition,
  isValidSubmissionStatus,
  requireAdminMutation,
  requireAdminRead,
  SubmissionStatus,
} from '@/lib/adminApi';
import {
  isLocalJsonFallbackAllowed,
  readJsonArraySafe,
  updateJsonRecordStatusSafe,
} from '@/lib/jsonFallback';

type UgcBriefSubmission = {
  id: string;
  brandName: string;
  contactName: string;
  email: string;
  website: string;
  niche: string;
  packageSelected: string;
  productDetails: string;
  targetAudience: string;
  creativeRequirements: string;
  referenceLinks: string;
  advertisingPreferences: string;
  paymentPreference: string;
  status: SubmissionStatus;
  submittedAt: string;
};

export async function GET() {
  const auth = await requireAdminRead();
  if (!auth.ok) return auth.response;

  const allowDevFallback = isLocalJsonFallbackAllowed();

  if (process.env.MONGODB_URI) {
    try {
      await connectToMongo();
      const docs = await UgcAdBriefModel.find({})
        .sort({ submittedAt: -1 })
        .lean<
          Array<{
            _id: unknown;
            brandName: string;
            contactName: string;
            email: string;
            website: string;
            niche: string;
            packageSelected: string;
            productDetails: string;
            targetAudience: string;
            creativeRequirements: string;
            referenceLinks?: string;
            advertisingPreferences: string;
            paymentPreference: string;
            status?: SubmissionStatus;
            submittedAt: Date;
          }>
        >();

      const briefs: UgcBriefSubmission[] = docs.map((d) => ({
        id: String(d._id),
        brandName: d.brandName,
        contactName: d.contactName,
        email: d.email,
        website: d.website,
        niche: d.niche,
        packageSelected: d.packageSelected,
        productDetails: d.productDetails,
        targetAudience: d.targetAudience,
        creativeRequirements: d.creativeRequirements,
        referenceLinks: d.referenceLinks || '',
        advertisingPreferences: d.advertisingPreferences,
        paymentPreference: d.paymentPreference,
        status: d.status ?? 'pending',
        submittedAt: new Date(d.submittedAt).toISOString(),
      }));

      return NextResponse.json({ briefs });
    } catch (err) {
      console.error('[Admin UGC Briefs GET] MongoDB error:', err instanceof Error ? err.message : 'unknown');
      if (!allowDevFallback) {
        return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
      }
    }
  } else if (!allowDevFallback) {
    return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
  }

  const raw = readJsonArraySafe<Partial<UgcBriefSubmission>>('ugc_ads.json');
  const briefs = raw
    .filter(
      (obj): obj is UgcBriefSubmission =>
        Boolean(obj) &&
        typeof obj.id === 'string' &&
        typeof obj.brandName === 'string' &&
        typeof obj.contactName === 'string' &&
        typeof obj.email === 'string' &&
        typeof obj.submittedAt === 'string'
    )
    .map((obj) => ({
      ...obj,
      referenceLinks: obj.referenceLinks || '',
      status: isValidSubmissionStatus(obj.status) ? obj.status : ('pending' as const),
    }))
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());

  return NextResponse.json({ briefs });
}

export async function PATCH(req: Request) {
  const auth = await requireAdminMutation(req);
  if (!auth.ok) return auth.response;

  const allowDevFallback = isLocalJsonFallbackAllowed();

  try {
    const body = (await req.json().catch(() => null)) as {
      id?: unknown;
      status?: unknown;
    } | null;

    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const id = typeof body.id === 'string' ? body.id.trim() : '';
    const nextStatus = body.status;

    if (!id || !isValidSubmissionStatus(nextStatus)) {
      return NextResponse.json({ error: 'Missing or invalid parameters' }, { status: 400 });
    }

    if (!allowDevFallback && !process.env.MONGODB_URI) {
      return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
    }

    let updatedMongo = false;

    if (process.env.MONGODB_URI) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        try {
          await connectToMongo();
          const existing = await UgcAdBriefModel.findById(id).lean<{ status?: SubmissionStatus } | null>();
          if (existing) {
            const currentStatus = isValidSubmissionStatus(existing.status) ? existing.status : 'pending';
            if (!isAllowedStatusTransition(currentStatus, nextStatus)) {
              return NextResponse.json(
                { error: `Invalid status transition to "${nextStatus}".` },
                { status: 400 }
              );
            }
            await UgcAdBriefModel.findByIdAndUpdate(id, { status: nextStatus }, { new: true });
            updatedMongo = true;
          } else if (!allowDevFallback) {
            return NextResponse.json({ error: 'UGC brief record not found' }, { status: 404 });
          }
        } catch (err) {
          console.error('[Admin UGC Briefs PATCH] MongoDB error:', err instanceof Error ? err.message : 'unknown');
          if (!allowDevFallback) {
            return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
          }
        }
      } else if (!allowDevFallback) {
        return NextResponse.json({ error: 'Invalid UGC brief identifier' }, { status: 400 });
      }
    }

    if (updatedMongo) {
      return NextResponse.json({ ok: true, status: nextStatus });
    }

    if (!allowDevFallback) {
      return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
    }

    const existingJson = readJsonArraySafe<UgcBriefSubmission>('ugc_ads.json');
    const jsonMatch = existingJson.find((x) => x.id === id);
    if (!jsonMatch) {
      return NextResponse.json({ error: 'UGC brief record not found' }, { status: 404 });
    }

    const currentJsonStatus = isValidSubmissionStatus(jsonMatch.status) ? jsonMatch.status : 'pending';
    if (!isAllowedStatusTransition(currentJsonStatus, nextStatus)) {
      return NextResponse.json(
        { error: `Invalid status transition to "${nextStatus}".` },
        { status: 400 }
      );
    }

    const jsonUpdated = updateJsonRecordStatusSafe<UgcBriefSubmission>(
      'ugc_ads.json',
      (x) => x.id === id,
      nextStatus
    );

    if (!jsonUpdated) {
      return NextResponse.json({ error: 'Failed to update local UGC brief record' }, { status: 503 });
    }

    return NextResponse.json({ ok: true, status: nextStatus });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
