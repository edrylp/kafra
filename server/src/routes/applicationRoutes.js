import express from "express";
import protect from "../middleware/protect.js";
import {
  createApplication,
  getApplications,
  editApplication,
  getOneApplication,
  deleteApplication,
} from "../controllers/applicationController.js";
import validate from "../middleware/validate.js";
import {
  createApplicationValidator,
  updateApplicationValidator,
} from "../validators/applicationValidators.js";
import { idParamValidator } from "../validators/commonValidators.js";

const router = express.Router();

router.post(
  "/",
  protect,
  validate(createApplicationValidator),
  createApplication,
);

router.get("/", protect, getApplications);

router.get(
  "/:id",
  protect,
  validate(idParamValidator, "params"),
  getOneApplication,
);

router.patch(
  "/:id",
  protect,
  validate(idParamValidator, "params"),
  validate(updateApplicationValidator),
  editApplication,
);

router.delete(
  "/:id",
  protect,
  validate(idParamValidator, "params"),
  deleteApplication,
);

export default router;
