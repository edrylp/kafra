import express from "express";
import { login } from "../controllers/authController.js";
import validate from "../middleware/validate.js";
import { loginValidator } from "../validators/authValidators.js";

const router = express.Router();

router.post("/login", validate(loginValidator), login);

export default router;
