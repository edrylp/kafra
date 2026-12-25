import express from "express";
import protect from "../middleware/protect.js";
import { createApplication } from "../controllers/applicationController.js";

const router = express.Router();

router.post("/", protect, createApplication);

export default router;
