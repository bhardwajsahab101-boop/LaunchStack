import mongoose, { Schema } from "mongoose";

export type SchoolTrialDoc = {
    name: string;
    school: string;
    mobile: string;
    plan: string;
    status: "pending" | "accepted" | "rejected";
    submittedAt: Date;
};

const SchoolTrialSchema = new Schema<SchoolTrialDoc>(
    {
        name: { type: String, required: true },
        school: { type: String, required: true },
        mobile: { type: String, required: true },
        plan: { type: String, required: true },
        status: {
            type: String,
            enum: ["pending", "accepted", "rejected"],
            default: "pending",
            required: true,
        },
        submittedAt: { type: Date, required: true, default: () => new Date() },
    },
    { timestamps: false }
);

export const SchoolTrialModel =
    mongoose.models.SchoolTrial ??
    mongoose.model<SchoolTrialDoc>("SchoolTrial", SchoolTrialSchema);
