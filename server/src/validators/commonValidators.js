import vine from "@vinejs/vine";
import "../config/vine.js";

const objectId = () => vine.string().regex(/^[a-f\d]{24}$/i);
const idParam = (name) => vine.create({ [name]: objectId() });

export const idParamValidator = idParam("id");
