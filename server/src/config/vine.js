import vine, { SimpleMessagesProvider } from "@vinejs/vine";
import {
  STATUSES,
  SOURCES,
  APPLICATION_METHODS,
} from "../models/Application.js";

vine.messagesProvider = new SimpleMessagesProvider(
  {
    // Applicable for all fields
    required: "The {{ field }} field is required",
    string: "The value of {{ field }} field must be a string",
    boolean: "The {{ field }} must be true or false",
    email: "The value is not a valid email address",
    maxLength: "The {{ field }} cannot exceed {{ max }} characters",

    // Date applied
    "dateApplied.regex": "Date applied must be in YYYY-MM-DD format",

    // Enums
    "status.enum": `Status must be one of: ${STATUSES.join(", ")}`,
    "source.enum": `Source must be one of: ${SOURCES.join(", ")}`,
    "applicationMethod.enum": `Application method must be one of: ${APPLICATION_METHODS.join(", ")}`,
  },
  {
    companyName: "company name",
    dateApplied: "date applied",
    hasCoverLetter: "cover letter flag",
    jobLink: "job link",
    applicationMethod: "application method",
  },
);
