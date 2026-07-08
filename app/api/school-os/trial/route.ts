import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { connectToMongo } from "../../../lib/mongodb";
import { SchoolTrialModel } from "../../../models/SchoolTrial";

type SchoolTrialSubmission = {
    id: string;
    name: string;
    school: string;
    mobile: string;
    plan: string;
    status: "pending" | "accepted" | "rejected";
    submittedAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "school_trials.json");

async function ensureDataFile() {
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(dataFile)) {
        fs.writeFileSync(dataFile, JSON.stringify([]));
    }
}

async function persistToJsonFallback(submission: SchoolTrialSubmission) {
    await ensureDataFile();

    const raw = fs.readFileSync(dataFile, "utf-8");
    const parsed = JSON.parse(raw || "[]");
    const next = Array.isArray(parsed) ? [...parsed, submission] : [submission];

    fs.writeFileSync(dataFile, JSON.stringify(next, null, 2));
}

export async function POST(req: Request) {
    const body = (await req.json().catch(() => ({}))) as {
        name?: string;
        school?: string;
        mobile?: string;
        plan?: string;
    };

    const name = (body.name || "").toString().trim();
    const school = (body.school || "").toString().trim();
    const mobile = (body.mobile || "").toString().trim();
    const plan = (body.plan || "").toString().trim();

    if (!name || !school || !mobile || !plan) {
        return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const submission: SchoolTrialSubmission = {
        id:
            typeof crypto !== "undefined" && "randomUUID" in crypto
                ? crypto.randomUUID()
                : String(Date.now()),
        name,
        school,
        mobile,
        plan,
        status: "pending",
        submittedAt: new Date().toISOString(),
    };

    // Always persist to JSON fallback
    await persistToJsonFallback(submission);

    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI missing");
        }
        await connectToMongo();

        await SchoolTrialModel.create({
            name,
            school,
            mobile: submission.mobile,
            plan,
            status: "pending",
            submittedAt: new Date(submission.submittedAt),
        });

        return NextResponse.json({ ok: true, submission });
    } catch {
        return NextResponse.json({ ok: true, submission, fallback: true });
    }
}
