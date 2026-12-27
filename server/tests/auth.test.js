import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { LOGIN_ROUTE, APPLICATION_ROUTE, bearer, createUser } from "./helpers.js";

describe("Auth", () => {
  it("returns a token that work on the protected route", async () => {
    const user = await createUser();

    const login = await request(app)
      .post(LOGIN_ROUTE)
      .send({ email: user.email, password: user.password });
    expect(login.status).toBe(200);

    const loggedIn = await request(app)
      .get(APPLICATION_ROUTE)
      .set("Authorization", bearer(login.body.data.token));
    expect(loggedIn.status).toBe(200);
  });

  it("returns 401 when there's no token provided", async () => {
    const res = await request(app).get(APPLICATION_ROUTE);
    expect(res.status).toBe(401);
  });

  it("returns 401 when the token is malformed", async () => {
    const res = await request(app)
      .get(APPLICATION_ROUTE)
      .set("Authorization", "Bearer not-a-real-token");
    expect(res.status).toBe(401);
  });

  it("returns 401 when the Authorization header is not a Bearer token", async () => {
    const res = await request(app)
      .get(APPLICATION_ROUTE)
      .set("Authorization", "abc123");
    expect(res.status).toBe(401);
  });
});
