import "../config/vine.js";
import vine from "@vinejs/vine";

export const loginValidator = vine.create({
  email: vine.string().trim().toLowerCase().email(),
  password: vine.string(),
});
