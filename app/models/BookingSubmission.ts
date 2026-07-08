import mongoose, { Schema } from "mongoose";

export type BookingSubmissionDoc = {
    name: string;
    email: string;
    mobile: string;
    projectType: string;
    message: string;
    status: "pending" | "accepted" | "rejected";
    submittedAt: Date;
};

const BookingSubmissionSchema = new Schema<BookingSubmissionDoc>(
    {
        name: { type: String, required: true },
        email: { type: String, required: true },
        mobile: { type: String, required: true },
        projectType: { type: String, required: true },
        message: { type: String, required: true },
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


export const BookingSubmissionModel =
    mongoose.models.BookingSubmission ??
    mongoose.model<BookingSubmissionDoc>("BookingSubmission", BookingSubmissionSchema);

