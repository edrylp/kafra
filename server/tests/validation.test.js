import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { LOGIN_ROUTE, PASSWORD, INVALID_NOTE, createUser } from "./helpers.js";
import {
  createApplicationValidator,
  updateApplicationValidator,
} from "../src/validators/applicationValidators.js";
import { loginValidator } from "../src/validators/authValidators.js";
import { idParamValidator } from "../src/validators/commonValidators.js";

describe("Login Validator", () => {
  it("rejects object input such as { $gt: '' } for email with 400", async () => {
    const res = await request(app)
      .post(LOGIN_ROUTE)
      .send({ email: { $gt: "" }, password: PASSWORD });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("The value of email field must be a string");
  });

  it("rejects object input such as { $gt: '' } for password with 400", async () => {
    const user = await createUser();

    const res = await request(app)
      .post(LOGIN_ROUTE)
      .send({ email: user.email, password: { $gt: "" } });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe(
      "The value of password field must be a string",
    );
  });

  it("rejects array input for email with 400", async () => {
    const res = await request(app)
      .post(LOGIN_ROUTE)
      .send({ email: ["user.email"], password: PASSWORD });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("The value of email field must be a string");
  });

  it("rejects array input for password with 400", async () => {
    const { email, password } = await createUser();

    const res = await request(app)
      .post(LOGIN_ROUTE)
      .send({ email, password: [`${password}`] });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe(
      "The value of password field must be a string",
    );
  });

  it("rejects wrong email with a similar 401 message as wrong password", async () => {
    const { email, password } = await createUser();

    const res = await request(app)
      .post(LOGIN_ROUTE)
      .send({ email: "differentemail@example.com", password });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe("Invalid email or password");
  });

  it("rejects wrong password with a similar 401 message as wrong email", async () => {
    const { email, password } = await createUser();

    const res = await request(app)
      .post(LOGIN_ROUTE)
      .send({ email, password: "wrongpassword" });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe("Invalid email or password");
  });

  it.each([
    ["missing email", "email", { password: PASSWORD }],
    ["missing password", "password", { email: "user@example.com" }],
    [
      "invalid email format",
      "email",
      { email: "not-an-email", password: PASSWORD },
    ],
  ])("rejects %s", async (_name, field, body) => {
    await expect(loginValidator.validate(body)).rejects.toMatchObject({
      messages: expect.arrayContaining([expect.objectContaining({ field })]),
    });
  });
});

// Application Validation
const validApplication = {
  companyName: "Test V2",
  position: "Junior Software Developer",
  status: "Applied",
  dateApplied: "2022-12-31",
  source: "JobStreet",
  jobLink: "",
  hasCoverLetter: false,
  applicationMethod: "JobStreet",
  notes: "This is the updated note",
};

describe("createApplicationValidator", () => {
  it("accepts a valid body", async () => {
    await expect(
      createApplicationValidator.validate(validApplication),
    ).resolves.toBeDefined();
  });

  it.each([
    ["missing company name", "companyName", { companyName: undefined }],
    ["missing position", "position", { position: undefined }],
    ["missing date applied", "dateApplied", { dateApplied: undefined }],
    ["missing source", "source", { source: undefined }],
    [
      "missing application method",
      "applicationMethod",
      { applicationMethod: undefined },
    ],
    ["whitespace only company name", "companyName", { companyName: "  " }],
    ["whitespace only position", "position", { position: "  " }],
    ["invalid status", "status", { status: "Rejected" }],
    ["invalid source", "source", { source: "OnlineJobsPH" }],
    [
      "invalid application method",
      "applicationMethod",
      { applicationMethod: "LinkedIn" },
    ],
    [
      "invalid date applied format",
      "dateApplied",
      { dateApplied: "12-21-2024" },
    ],
    ["invalid date applied", "dateApplied", { dateApplied: "2026-12-32" }],
    [
      "non-string company name",
      "companyName",
      { companyName: ["Company XYZ"] },
    ],
    ["non-string position", "position", { position: 123 }],
    [
      "non-http or non-https job links",
      "jobLink",
      { jobLink: "mailto:example@example.com" },
    ],
    [
      "non-boolean cover letter flag",
      "hasCoverLetter",
      { hasCoverLetter: "yes" },
    ],
    ["notes greater than 2000 chars", "notes", { notes: INVALID_NOTE }],
  ])("rejects %s", async (_name, field, override) => {
    await expect(
      createApplicationValidator.validate({ ...validApplication, ...override }),
    ).rejects.toMatchObject({
      messages: expect.arrayContaining([expect.objectContaining({ field })]),
    });
  });
});

describe("idParamValidator", () => {
  it("accepts a valid MongoDB ObjectId", async () => {
    await expect(
      idParamValidator.validate({ id: "507f1f77bcf86cd799439011" }),
    ).resolves.toEqual({ id: "507f1f77bcf86cd799439011" });
  });

  it.each([
    ["missing id", {}],
    ["empty id string", { id: "" }],
    ["invalid id", { id: "not-a-valid-id" }],
    ["23-char hex", { id: "507f1f77bcf86cd79943901" }],
    ["25-char hex", { id: "507f1f77bcf86cd7994390112" }],
  ])("rejects %s", async (_name, param) => {
    await expect(
      idParamValidator.validate(param),
    ).rejects.toMatchObject({
      messages: expect.arrayContaining([
        expect.objectContaining({ field: "id" }),
      ]),
    });
  });
});

describe("updateApplicationValidator", () => {
  it("accepts a valid body", async () => {
    await expect(
      updateApplicationValidator.validate(validApplication),
    ).resolves.toBeDefined();
  });

  it("accepts a partial body", async () => {
    await expect(
      updateApplicationValidator.validate({ notes: "Updated note" }),
    ).resolves.toEqual({ notes: "Updated note" });
  });

  it.each([
    ["whitespace only company name", "companyName", { companyName: "  " }],
    ["whitespace only position", "position", { position: "  " }],
    ["invalid status", "status", { status: "Rejected" }],
    ["invalid source", "source", { source: "OnlineJobsPH" }],
    [
      "invalid application method",
      "applicationMethod",
      { applicationMethod: "LinkedIn" },
    ],
    [
      "invalid date applied format",
      "dateApplied",
      { dateApplied: "12-21-2024" },
    ],
    ["invalid date applied", "dateApplied", { dateApplied: "2026-12-32" }],
    [
      "non-string company name",
      "companyName",
      { companyName: ["Company XYZ"] },
    ],
    ["non-string position", "position", { position: 123 }],
    [
      "non-http or non-https job links",
      "jobLink",
      { jobLink: "mailto:example@example.com" },
    ],
    [
      "non-boolean cover letter flag",
      "hasCoverLetter",
      { hasCoverLetter: "yes" },
    ],
    ["notes greater than 2000 chars", "notes", { notes: INVALID_NOTE }],
  ])("rejects %s", async (_name, field, override) => {
    await expect(
      updateApplicationValidator.validate({ ...validApplication, ...override }),
    ).rejects.toMatchObject({
      messages: expect.arrayContaining([expect.objectContaining({ field })]),
    });
  });
});
