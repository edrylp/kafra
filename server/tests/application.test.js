import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { bearer, loginUser, createApplication } from "./helpers.js";
import Application from "../src/models/Application.js";

const APPLICATIONS = "/api/applications";

describe("GET /applications", () => {
  it("returns only the logged-in user's applications", async () => {
    const user = await loginUser();
    const other = await loginUser();
    const ownApplication = await createApplication(user.id);
    const otherApplication = await createApplication(other.id);

    const res = await request(app)
      .get(APPLICATIONS)
      .set("Authorization", bearer(user.token))

    expect(res.status).toBe(200);  
    const ids = res.body.data.map((app) => app._id);

    expect(ids).toContain(ownApplication._id.toString());
    expect(ids).not.toContain(otherApplication._id.toString());
  });
});

describe("GET /applications/:id visibility", () => {
  it("returns 401 to a guest", async () => {
    const user = await loginUser();
    const application = await createApplication(user.id);

    const res = await request(app).get(`${APPLICATIONS}/${application._id}`);
    expect(res.status).toBe(401);
  });

  it("returns 404 to a non-owner and 200 to the owner", async () => {
    const owner = await loginUser();
    const other = await loginUser();
    const application = await createApplication(owner.id);
    const url = `${APPLICATIONS}/${application._id}`;

    const get = (token) =>
      request(app).get(url).set("Authorization", bearer(token));

    expect((await get(other.token)).status).toBe(404);
    expect((await get(owner.token)).status).toBe(200);
  });
});

describe("Ownership check", () => {
  it("PATCH /applications/:id returns 200 to owners when editing an application", async () => {
    const user = await loginUser();
    const application = await createApplication(user.id);

    const res = await request(app)
      .patch(`${APPLICATIONS}/${application._id}`)
      .set("Authorization", bearer(user.token))
      .send({ notes: "This is the updated note." });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.notes).toBe("This is the updated note.");
  });

  it("PATCH /applications/:id returns 404 to non-owners when editing an application", async () => {
    const owner = await loginUser();
    const other = await loginUser();
    const application = await createApplication(owner.id);

    const res = await request(app)
      .patch(`${APPLICATIONS}/${application._id}`)
      .set("Authorization", bearer(other.token))
      .send({ notes: "This is the updated note." });
    expect(res.status).toBe(404);
    const after = await Application.findById(application._id);
    expect(after.notes).toBe("This is a note for testing");
  });

  it("DELETE /applications/:id returns 200 to owners when deleting an application", async () => {
    const user = await loginUser();
    const application = await createApplication(user.id);

    const res = await request(app)
      .delete(`${APPLICATIONS}/${application._id}`)
      .set("Authorization", bearer(user.token));
    expect(res.status).toBe(200);
    expect(await Application.findById(application._id)).toBeNull();
  });

  it("DELETE /applications/:id returns 404 to non-owners when deleting an application", async () => {
    const owner = await loginUser();
    const other = await loginUser();
    const application = await createApplication(owner.id);

    const res = await request(app)
      .delete(`${APPLICATIONS}/${application._id}`)
      .set("Authorization", bearer(other.token));
    expect(res.status).toBe(404);
    const after = await Application.findById(application._id);
    expect(after.status).toBe("Applied");
  });
});
