import Application from "../models/Application.js";
import {
  STATUSES,
  SOURCES,
  APPLICATION_METHODS,
} from "../models/Application.js";

export const createApplication = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    const {
      companyName,
      position,
      status,
      dateApplied,
      source,
      jobLink,
      hasCoverLetter,
      applicationMethod,
      notes,
    } = req.body;

    if (!companyName?.trim() || !position?.trim() || !dateApplied?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Company name, position, and date applied are required",
      });
    }

    if (status !== undefined && !STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${STATUSES.join(", ")}.`,
      });
    }

    if (source !== undefined && !SOURCES.includes(source)) {
      return res.status(400).json({
        success: false,
        message: `Source must be one of: ${SOURCES.join(", ")}.`,
      });
    }

    if (hasCoverLetter !== undefined && typeof hasCoverLetter !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Cover letter value must be a boolean.",
      });
    }

    if (
      applicationMethod !== undefined &&
      !APPLICATION_METHODS.includes(applicationMethod)
    ) {
      return res.status(400).json({
        success: false,
        message: `Application method must be one of: ${APPLICATION_METHODS.join(", ")}.`,
      });
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(dateApplied.trim())) {
      return res.status(400).json({
        success: false,
        message: "Date applied must be in YYYY-MM-DD format.",
      });
    }
    const [year, month, day] = dateApplied.trim().split("-").map(Number);
    const parsed = new Date(Date.UTC(year, month - 1, day));
    if (
      parsed.getUTCFullYear() !== year ||
      parsed.getUTCMonth() !== month - 1 ||
      parsed.getUTCDate() !== day
    ) {
      return res.status(400).json({
        success: false,
        message: "Date applied must be a valid calendar date.",
      });
    }

    if (jobLink !== undefined && jobLink !== "") {
      try {
        new URL(jobLink);
      } catch {
        return res.status(400).json({
          success: false,
          message: "Job link must be a valid URL.",
        });
      }
    }

    const normalizedJobLink =
      typeof jobLink === "string" && jobLink.trim() !== ""
        ? jobLink.trim()
        : null;

    const normalizedNotes = typeof notes === "string" ? notes.trim() : "";

    const newApplication = await Application.create({
      userId,
      companyName: companyName.trim(),
      position: position.trim(),
      status,
      dateApplied: dateApplied.trim(),
      source,
      jobLink: normalizedJobLink,
      hasCoverLetter,
      applicationMethod,
      notes: normalizedNotes,
    });

    return res.status(201).json({
      success: true,
      data: newApplication,
    });
  } catch (err) {
    next(err);
  }
};

export const getApplications = async (req, res, next) => {
  try {
    const userId = req.user?.id;

    const applications = await Application.find({ userId }).sort({
      dateApplied: -1,
      _id: -1,
    });

    return res.status(200).json({
      success: true,
      data: applications,
    });
  } catch (err) {
    next(err);
  }
};

export const editApplication = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authorized",
      });
    }
    const updates = req.body;
    if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request body",
      });
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: "No fields to update" });
    }

    const application = await Application.findOne({
      _id: req.params?.id,
      userId,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    Object.assign(application, updates);
    await application.save();

    return res.status(200).json({
      success: true,
      data: application,
    });
  } catch (err) {
    next(err);
  }
};
