import mongoose from "mongoose";

export const SOURCES = [
  "LinkedIn",
  "Indeed",
  "JobStreet",
  "Kalibrr",
  "Company Career Page",
  "Facebook",
  "Other",
];
export const STATUSES = [
  "Applied",
  "Interviewing",
  "Offer",
  "Offer Declined",
  "Not Selected",
  "Withdrawn",
];
export const APPLICATION_METHODS = [
  "LinkedIn Easy Apply",
  "Indeed",
  "JobStreet",
  "Kalibrr",
  "Company Career Page",
  "Job Board",
  "Email",
  "Other",
];

const applicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    position: {
      type: String,
      required: [true, "Position is required"],
      trim: true,
    },
    status: {
      type: String,
      required: [true, "Status is required"],
      enum: STATUSES,
      default: "Applied",
    },
    dateApplied: {
      type: String,
      required: [true, "Date applied is required"],
      trim: true,
      match: [/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"],
      validate: {
        validator(value) {
          const [year, month, day] = value.split("-").map(Number);
          const parsed = new Date(Date.UTC(year, month - 1, day));
          return (
            parsed.getUTCFullYear() === year &&
            parsed.getUTCMonth() === month - 1 &&
            parsed.getUTCDate() === day
          );
        },
        message: "Date applied must be a valid calendar date",
      },
    },
    source: {
      type: String,
      required: [true, "Source is required"],
      enum: SOURCES,
    },
    jobLink: {
      type: String,
      trim: true,
      default: null,
      // Normalize blank strings to null on both create and edit
      set: (value) => (typeof value === "string" && value.trim() === "" ? null : value),
      validate: {
        validator: (value) => {
          if (!value) return true;
          try {
            const parsed = new URL(value);
            return ["http:", "https:"].includes(parsed.protocol);
          } catch {
            return false;
          }
        },
        message: "Invalid URL format",
      },
    },
    hasCoverLetter: {
      type: Boolean,
      default: false,
    },
    applicationMethod: {
      type: String,
      required: [true, "Application method is required"],
      enum: APPLICATION_METHODS,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, "Notes cannot exceed 2000 characters"],
      default: "",
    },
  },
  { timestamps: true, toJSON: { versionKey: false } },
);

applicationSchema.index({ userId: 1, dateApplied: -1, _id: -1 });

export default mongoose.model("Application", applicationSchema);
