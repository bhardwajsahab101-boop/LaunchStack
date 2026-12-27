import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToMongo } from '@/app/lib/mongodb';
import { BookingSubmissionModel } from '@/app/models/BookingSubmission';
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

type BookingSubmission = {
  id: string;
  name: string;
  email: string;
  mobile: string;
  projectType: string;
  message: string;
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
      const docs = await BookingSubmissionModel.find({})
        .sort({ submittedAt: -1 })
        .lean<
          {
            _id: unknown;
            name: string;
            email: string;
            projectType: string;
            message: string;
            mobile: string;
            status?: SubmissionStatus;
            submittedAt: Date;
          }[]
        >();

      const submissions: BookingSubmission[] = docs.map((d) => ({
        id: String(d._id),
        name: d.name,
        email: d.email,
        mobile: d.mobile,
        projectType: d.projectType,
        message: d.message,
        status: d.status ?? 'pending',
        submittedAt: new Date(d.submittedAt).toISOString(),
      }));

      return NextResponse.json({ submissions });
    } catch (err) {
      console.error('[Admin Bookings GET] MongoDB error:', err instanceof Error ? err.message : 'unknown');
      if (!allowDevFallback) {
        return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
      }
    }
  } else if (!allowDevFallback) {
    return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
  }

  const raw = readJsonArraySafe<Partial<BookingSubmission>>('bookings.json');
  const submissions = raw
    .filter(
      (obj): obj is BookingSubmission =>
        Boolean(obj) &&
        typeof obj.id === 'string' &&
        typeof obj.name === 'string' &&
        typeof obj.email === 'string' &&
        typeof obj.mobile === 'string' &&
        typeof obj.projectType === 'string' &&
        typeof obj.message === 'string' &&
        typeof obj.submittedAt === 'string'
    )
    .map((obj) => ({
      ...obj,
      status: isValidSubmissionStatus(obj.status) ? obj.status : ('pending' as const),
    }))
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());

  return NextResponse.json({ submissions });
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
      email?: unknown;
    } | null;

    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const id = typeof body.id === 'string' ? body.id.trim() : '';
    const nextStatus = body.status;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';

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
          const existing = await BookingSubmissionModel.findById(id).lean<{ status?: SubmissionStatus } | null>();
          if (existing) {
            const currentStatus = isValidSubmissionStatus(existing.status) ? existing.status : 'pending';
            if (!isAllowedStatusTransition(currentStatus, nextStatus)) {
              return NextResponse.json(
                { error: `Invalid status transition to "${nextStatus}".` },
                { status: 400 }
              );
            }
            await BookingSubmissionModel.findByIdAndUpdate(id, { status: nextStatus }, { new: true });
            updatedMongo = true;
          } else if (!allowDevFallback) {
            return NextResponse.json({ error: 'Booking record not found' }, { status: 404 });
          }
        } catch (err) {
          console.error('[Admin Bookings PATCH] MongoDB error:', err instanceof Error ? err.message : 'unknown');
          if (!allowDevFallback) {
            return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
          }
        }
      } else if (!allowDevFallback) {
        return NextResponse.json({ error: 'Invalid booking identifier' }, { status: 400 });
      }
    }

    if (updatedMongo) {
      return NextResponse.json({ ok: true, status: nextStatus });
    }

    if (!allowDevFallback) {
      return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 });
    }

    // Development-only JSON fallback
    const existingJson = readJsonArraySafe<BookingSubmission>('bookings.json');
    const jsonMatch = existingJson.find(
      (x) =>
        x.id === id ||
        (Boolean(name) && Boolean(email) && x.name?.trim() === name && x.email?.trim() === email)
    );
    if (!jsonMatch) {
      return NextResponse.json({ error: 'Booking record not found' }, { status: 404 });
    }

    const currentJsonStatus = isValidSubmissionStatus(jsonMatch.status) ? jsonMatch.status : 'pending';
    if (!isAllowedStatusTransition(currentJsonStatus, nextStatus)) {
      return NextResponse.json(
        { error: `Invalid status transition to "${nextStatus}".` },
        { status: 400 }
      );
    }

    const jsonUpdated = updateJsonRecordStatusSafe<BookingSubmission>(
      'bookings.json',
      (x) =>
        x.id === id ||
        (Boolean(name) && Boolean(email) && x.name?.trim() === name && x.email?.trim() === email),
      nextStatus
    );

    if (!jsonUpdated) {
      return NextResponse.json({ error: 'Failed to update local booking record' }, { status: 503 });
    }

    return NextResponse.json({ ok: true, status: nextStatus });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
