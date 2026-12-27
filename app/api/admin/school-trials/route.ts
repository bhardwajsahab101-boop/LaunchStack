import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToMongo } from '@/app/lib/mongodb';
import { SchoolTrialModel } from '@/app/models/SchoolTrial';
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

type SchoolTrialSubmission = {
  id: string;
  name: string;
  school: string;
  mobile: string;
  plan: string;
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
      const docs = await SchoolTrialModel.find({})
        .sort({ submittedAt: -1 })
        .lean<
          {
            _id: unknown;
            name: string;
            school: string;
            mobile: string;
            plan: string;
            status?: SubmissionStatus;
            submittedAt: Date;
          }[]
        >();

      const trials: SchoolTrialSubmission[] = docs.map((d) => ({
        id: String(d._id),
        name: d.name,
        school: d.school,
        mobile: d.mobile,
        plan: d.plan,
        status: d.status ?? 'pending',
        submittedAt: new Date(d.submittedAt).toISOString(),
      }));

      return NextResponse.json({ trials });
    } catch (err) {
      console.error('[Admin School Trials GET] MongoDB error:', err instanceof Error ? err.message : 'unknown');
      if (!allowDevFallback) {
        return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
      }
    }
  } else if (!allowDevFallback) {
    return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
  }

  const raw = readJsonArraySafe<Partial<SchoolTrialSubmission>>('school_trials.json');
  const trials = raw
    .filter(
      (obj): obj is SchoolTrialSubmission =>
        Boolean(obj) &&
        typeof obj.id === 'string' &&
        typeof obj.name === 'string' &&
        typeof obj.school === 'string' &&
        typeof obj.mobile === 'string' &&
        typeof obj.plan === 'string' &&
        typeof obj.submittedAt === 'string'
    )
    .map((obj) => ({
      ...obj,
      status: isValidSubmissionStatus(obj.status) ? obj.status : ('pending' as const),
    }))
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());

  return NextResponse.json({ trials });
}

export async function PATCH(req: Request) {
  const auth = await requireAdminMutation(req);
  if (!auth.ok) return auth.response;

  const allowDevFallback = isLocalJsonFallbackAllowed();

  try {
    const body = (await req.json().catch(() => null)) as {
      id?: unknown;
      status?: unknown;
      name?: unknown;
      school?: unknown;
    } | null;

    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const id = typeof body.id === 'string' ? body.id.trim() : '';
    const nextStatus = body.status;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const school = typeof body.school === 'string' ? body.school.trim() : '';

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
          const existing = await SchoolTrialModel.findById(id).lean<{ status?: SubmissionStatus } | null>();
          if (existing) {
            const currentStatus = isValidSubmissionStatus(existing.status) ? existing.status : 'pending';
            if (!isAllowedStatusTransition(currentStatus, nextStatus)) {
              return NextResponse.json(
                { error: `Invalid status transition to "${nextStatus}".` },
                { status: 400 }
              );
            }
            await SchoolTrialModel.findByIdAndUpdate(id, { status: nextStatus }, { new: true });
            updatedMongo = true;
          } else if (!allowDevFallback) {
            return NextResponse.json({ error: 'School trial record not found' }, { status: 404 });
          }
        } catch (err) {
          console.error('[Admin School Trials PATCH] MongoDB error:', err instanceof Error ? err.message : 'unknown');
          if (!allowDevFallback) {
            return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
          }
        }
      } else if (!allowDevFallback) {
        return NextResponse.json({ error: 'Invalid school trial identifier' }, { status: 400 });
      }
    }

    if (updatedMongo) {
      return NextResponse.json({ ok: true, status: nextStatus });
    }

    if (!allowDevFallback) {
      return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
    }

    const existingJson = readJsonArraySafe<SchoolTrialSubmission>('school_trials.json');
    const jsonMatch = existingJson.find(
      (x) =>
        x.id === id ||
        (Boolean(name) && Boolean(school) && x.name?.trim() === name && x.school?.trim() === school)
    );
    if (!jsonMatch) {
      return NextResponse.json({ error: 'School trial record not found' }, { status: 404 });
    }

    const currentJsonStatus = isValidSubmissionStatus(jsonMatch.status) ? jsonMatch.status : 'pending';
    if (!isAllowedStatusTransition(currentJsonStatus, nextStatus)) {
      return NextResponse.json(
        { error: `Invalid status transition to "${nextStatus}".` },
        { status: 400 }
      );
    }

    const jsonUpdated = updateJsonRecordStatusSafe<SchoolTrialSubmission>(
      'school_trials.json',
      (x) =>
        x.id === id ||
        (Boolean(name) && Boolean(school) && x.name?.trim() === name && x.school?.trim() === school),
      nextStatus
    );

    if (!jsonUpdated) {
      return NextResponse.json({ error: 'Failed to update local school trial record' }, { status: 503 });
    }

    return NextResponse.json({ ok: true, status: nextStatus });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
