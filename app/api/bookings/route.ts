import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

import { connectToMongo } from "../../lib/mongodb";
import { BookingSubmissionModel } from "../../models/BookingSubmission";

type BookingSubmission = {
    id: string;
    name: string;
    email: string;
    mobile: string;
    projectType: string;
    message: string;
    status: "pending" | "accepted" | "rejected";
    submittedAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "bookings.json");

async function ensureDataFile() {
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(dataFile)) {
        fs.writeFileSync(dataFile, JSON.stringify([]));
    }
}

async function persistToJsonFallback(submission: BookingSubmission) {
    await ensureDataFile();

    const raw = fs.readFileSync(dataFile, "utf-8");
    const parsed = JSON.parse(raw || "[]");
    const next = Array.isArray(parsed) ? [...parsed, submission] : [submission];

    fs.writeFileSync(dataFile, JSON.stringify(next, null, 2));
}

export async function POST(req: Request) {
    const body = (await req.json().catch(() => ({}))) as {
        name?: string;
        email?: string;
        mobile?: string;
        projectType?: string;
        message?: string;
    };

    const name = (body.name || "").toString().trim();
    const email = (body.email || "").toString().trim();
    const mobile = (body.mobile || "").toString().trim();
    const projectType = (body.projectType || "").toString().trim();
    const message = (body.message || "").toString().trim();

    if (!name || !email || !mobile || !projectType || !message) {
        return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const submission: BookingSubmission = {
        id:
            typeof crypto !== "undefined" && "randomUUID" in crypto
                ? crypto.randomUUID()
                : String(Date.now()),
        name,
        email,
        mobile,
        projectType,
        message,
        status: "pending",
        submittedAt: new Date().toISOString(),
    };

    // Always persist to JSON (so /admin/data always has data),
    // and also write to MongoDB if configured.
    await persistToJsonFallback(submission);

    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI missing");
        }
        await connectToMongo();

        await BookingSubmissionModel.create({
            name,
            email,
            mobile: submission.mobile,
            projectType,
            message,
            status: "pending",
            submittedAt: new Date(submission.submittedAt),
        });

        return NextResponse.json({ ok: true, submission });
    } catch {
        return NextResponse.json({ ok: true, submission, fallback: true });
    }


}


