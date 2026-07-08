import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

import { connectToMongo } from "../../../lib/mongodb";
import { BookingSubmissionModel } from "../../../models/BookingSubmission";

const dataFile = path.join(process.cwd(), "data", "bookings.json");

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

export async function GET() {
    // Demo only: no server-side auth yet.

    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI missing");
        }
        await connectToMongo();

        const docs = await BookingSubmissionModel.find({})
            .sort({ submittedAt: -1 })
            .lean<{
                _id: unknown;
                name: string;
                email: string;
                projectType: string;
                message: string;
                mobile: string;
                status?: "pending" | "accepted" | "rejected";
                submittedAt: Date;
            }[]>();

        const submissions: BookingSubmission[] = docs.map((d) => ({
            id: String(d._id),
            name: d.name,
            email: d.email,
            mobile: d.mobile,
            projectType: d.projectType,
            message: d.message,
            status: d.status ?? "pending",
            submittedAt: new Date(d.submittedAt).toISOString(),
        }));

        return NextResponse.json({ submissions });
    } catch {
        const submissions = readJsonSafe(dataFile);
        const typed = submissions.filter((x): x is BookingSubmission => {
            if (!x || typeof x !== "object") return false;
            const obj = x as Partial<BookingSubmission>;
            return (
                typeof obj.id === "string" &&
                typeof obj.name === "string" &&
                typeof obj.email === "string" &&
                typeof obj.mobile === "string" &&
                typeof obj.projectType === "string" &&
                typeof obj.message === "string" &&
                typeof obj.submittedAt === "string"
            );
        }).map((obj) => ({
            ...obj,
            status: obj.status ?? "pending",
        }));
        return NextResponse.json({ submissions: typed });
    }
}

export async function PATCH(req: Request) {
    try {
        const body = (await req.json().catch(() => ({}))) as {
            id?: string;
            status?: string;
            name?: string;
            email?: string;
        };

        const { id, status, name, email } = body;

        if (!id || !status || !["pending", "accepted", "rejected"].includes(status)) {
            return NextResponse.json({ error: "Missing or invalid parameters" }, { status: 400 });
        }

        const validStatus = status as "pending" | "accepted" | "rejected";

        // 1. Update in MongoDB
        let mongoUpdated = false;
        try {
            if (process.env.MONGODB_URI) {
                await connectToMongo();
                const updated = await BookingSubmissionModel.findByIdAndUpdate(
                    id,
                    { status: validStatus },
                    { new: true }
                );
                if (updated) {
                    mongoUpdated = true;
                }
            }
        } catch (e) {
            console.error("[mongo status update error]", e);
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
                            (x.name === name && x.email === email) ||
                            (name && email && x.name?.trim() === name.trim() && x.email?.trim() === email.trim())
                    );
                    if (idx !== -1) {
                        parsed[idx].status = validStatus;
                        fs.writeFileSync(dataFile, JSON.stringify(parsed, null, 2));
                    }
                }
            }
        } catch (e) {
            console.error("[json status update error]", e);
        }

        return NextResponse.json({ ok: true });
    } catch (error: any) {
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}



