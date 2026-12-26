import "../config/vine.js";
import vine from "@vinejs/vine";
import {
  STATUSES,
  SOURCES,
  APPLICATION_METHODS,
} from "../models/Application.js";

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const calendarDate = vine.createRule((value, _options, field) => {
  if (typeof value !== "string" || !DATE_REGEX.test(value)) return;

  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  const valid =
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day;

  if (!valid) {
    field.report(
      "Date applied must be a valid calendar date",
      "calendarDate",
      field,
    );
  }
});

const httpUrl = vine.createRule((value, _options, field) => {
  if (typeof value !== "string" || !value) return;

  try {
    const parsed = new URL(value);
    if (!["http:", "https:"].includes(parsed.protocol)) {
      field.report("Job link must use http or https", "httpUrl", field);
    }
  } catch {
    field.report("Invalid URL format", "httpUrl", field);
  }
});

export const createApplicationValidator = vine.create({
  companyName: vine.string().trim().minLength(1),
  position: vine.string().trim().minLength(1),
  status: vine.enum(STATUSES).optional(),
  dateApplied: vine.string().trim().regex(DATE_REGEX).use(calendarDate()),
  source: vine.enum(SOURCES),
  jobLink: vine.string().trim().use(httpUrl()).optional().nullable(),
  hasCoverLetter: vine.boolean().optional(),
  applicationMethod: vine.enum(APPLICATION_METHODS),
  notes: vine.string().trim().maxLength(2000).optional(),
});

export const updateApplicationValidator = vine.create({
  companyName: vine.string().trim().minLength(1).optional(),
  position: vine.string().trim().minLength(1).optional(),
  status: vine.enum(STATUSES).optional(),
  dateApplied: vine
    .string()
    .trim()
    .regex(DATE_REGEX)
    .use(calendarDate())
    .optional(),
  source: vine.enum(SOURCES).optional(),
  jobLink: vine.string().trim().use(httpUrl()).optional().nullable(),
  hasCoverLetter: vine.boolean().optional(),
  applicationMethod: vine.enum(APPLICATION_METHODS).optional(),
  notes: vine.string().trim().maxLength(2000).optional(),
});
