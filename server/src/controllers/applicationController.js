import Application from "../models/Application.js";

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
    } = req.validated.body;

    const newApplication = await Application.create({
      userId,
      companyName,
      position,
      status,
      dateApplied,
      source,
      jobLink,
      hasCoverLetter,
      applicationMethod,
      notes,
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
    const updates = req.validated.body;

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No fields to update" });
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

export const getOneApplication = async (req, res, next) => {
  try {
    const userId = req.user?.id;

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

    return res.status(200).json({
      success: true,
      data: application,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const userId = req.user?.id;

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

    await application.deleteOne();

    return res.status(200).json({
      success: true,
      data: { message: "Successfully deleted" },
    });
  } catch (err) {
    next(err);
  }
};
