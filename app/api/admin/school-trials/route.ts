import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { connectToMongo } from "../../../lib/mongodb";
import { SchoolTrialModel } from "../../../models/SchoolTrial";

const dataFile = path.join(process.cwd(), "data", "school_trials.json");

function readJsonSafe(filePath: string): unknown[] {
    try {
        if (!fs.existsSync(filePath)) return [];
        const raw = fs.readFileSync(filePath, "utf-8");
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

type SchoolTrialSubmission = {
    id: string;
    name: string;
    school: string;
    mobile: string;
    plan: string;
    status: "pending" | "accepted" | "rejected";
    submittedAt: string;
};

export async function GET() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI missing");
        }
        await connectToMongo();

        const docs = await SchoolTrialModel.find({})
            .sort({ submittedAt: -1 })
            .lean<{
                _id: unknown;
                name: string;
                school: string;
                mobile: string;
                plan: string;
                status?: "pending" | "accepted" | "rejected";
                submittedAt: Date;
            }[]>();

        const trials: SchoolTrialSubmission[] = docs.map((d) => ({
            id: String(d._id),
            name: d.name,
            school: d.school,
            mobile: d.mobile,
            plan: d.plan,
            status: d.status ?? "pending",
            submittedAt: new Date(d.submittedAt).toISOString(),
        }));

        return NextResponse.json({ trials });
    } catch {
        const trials = readJsonSafe(dataFile);
        const typed = trials.filter((x): x is SchoolTrialSubmission => {
            if (!x || typeof x !== "object") return false;
            const obj = x as Partial<SchoolTrialSubmission>;
            return (
                typeof obj.id === "string" &&
                typeof obj.name === "string" &&
                typeof obj.school === "string" &&
                typeof obj.mobile === "string" &&
                typeof obj.plan === "string" &&
                typeof obj.submittedAt === "string"
            );
        }).map((obj) => ({
            ...obj,
            status: obj.status ?? "pending",
        }));
        return NextResponse.json({ trials: typed });
    }
}

export async function PATCH(req: Request) {
    try {
        const body = (await req.json().catch(() => ({}))) as {
            id?: string;
            status?: string;
            name?: string;
            school?: string;
        };

        const { id, status, name, school } = body;

        if (!id || !status || !["pending", "accepted", "rejected"].includes(status)) {
            return NextResponse.json({ error: "Missing or invalid parameters" }, { status: 400 });
        }

        const validStatus = status as "pending" | "accepted" | "rejected";

        // 1. Update in MongoDB
        let mongoUpdated = false;
        try {
            if (process.env.MONGODB_URI) {
                await connectToMongo();
                const updated = await SchoolTrialModel.findByIdAndUpdate(
                    id,
                    { status: validStatus },
                    { new: true }
                );
                if (updated) {
                    mongoUpdated = true;
                }
            }
        } catch (e) {
            console.error("[mongo school trial status update error]", e);
        }

        // 2. Update in JSON fallback
        try {
            if (fs.existsSync(dataFile)) {
                const raw = fs.readFileSync(dataFile, "utf-8");
                const parsed = JSON.parse(raw || "[]");
                if (Array.isArray(parsed)) {
                    const idx = parsed.findIndex(
                        (x: any) =>
                            x.id === id ||
                            (x.name === name && x.school === school) ||
                            (name && school && x.name?.trim() === name.trim() && x.school?.trim() === school.trim())
                    );
                    if (idx !== -1) {
                        parsed[idx].status = validStatus;
                        fs.writeFileSync(dataFile, JSON.stringify(parsed, null, 2));
                    }
                }
            }
        } catch (e) {
            console.error("[json school trial status update error]", e);
        }

        return NextResponse.json({ ok: true });
    } catch (error: any) {
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
