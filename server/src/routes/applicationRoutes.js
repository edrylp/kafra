import express from "express";
import protect from "../middleware/protect.js";
import {
  createApplication,
  getApplications,
} from "../controllers/applicationController.js";

const router = express.Router();

router.post("/", protect, createApplication);

router.get("/", protect, getApplications);

export default router;
