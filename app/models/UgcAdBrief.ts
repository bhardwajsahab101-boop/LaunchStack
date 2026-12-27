import mongoose, { Schema } from "mongoose";

export type UgcAdBriefDoc = {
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
  status: "pending" | "accepted" | "rejected";
  submittedAt: Date;
};

const UgcAdBriefSchema = new Schema<UgcAdBriefDoc>(
  {
    brandName: { type: String, required: true },
    contactName: { type: String, required: true },
    email: { type: String, required: true },
    website: { type: String, required: true },
    niche: { type: String, required: true },
    packageSelected: { type: String, required: true },
    productDetails: { type: String, required: true },
    targetAudience: { type: String, required: true },
    creativeRequirements: { type: String, required: true },
    referenceLinks: { type: String, default: "" },
    advertisingPreferences: { type: String, required: true },
    paymentPreference: { type: String, required: true },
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

export const UgcAdBriefModel =
  mongoose.models.UgcAdBrief ??
  mongoose.model<UgcAdBriefDoc>("UgcAdBrief", UgcAdBriefSchema);
