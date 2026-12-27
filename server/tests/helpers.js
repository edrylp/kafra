import request from "supertest";
import { expect } from "vitest";
import app from "../src/app.js";
import User from "../src/models/User.js";
import Application from "../src/models/Application.js";

export const LOGIN_ROUTE = "/api/auth/login";
export const APPLICATION_ROUTE = "/api/applications";
export const PASSWORD = "kafrauser2027";
export const INVALID_NOTE = "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien. Vestibulum purus quam, scelerisque ut, mollis sed, nonummy id, metus. Nullam accumsan lorem in dui. Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; In ac dui quis mi consectetuer lacinia. Nam pretium turpis et arcu. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum. Sed aliquam ultrices mauris. Integer ante arcu, accumsan a, consectetuer eget, posuere ut, mauris. Praesent adipiscing. Phasellus ullamcorper ipsum rutrum nunc. Nunc nonummy metus. Vestibu"
let counter = 0;

export const bearer = (token) => `Bearer ${token}`;

export const createUser = async ({ email: customEmail, password = PASSWORD } = {}) => {
  counter += 1;

  const email = customEmail ?? `kafrauser${counter}@example.com`;

  await User.create({
    email,
    password,
  });

  return { email, password };
};

export const loginUser = async () => {
  const user = await createUser();
  const res = await request(app)
    .post("/api/auth/login")
    .send({ email: user.email, password: user.password });
  expect(res.status).toBe(200);
  return { id: res.body.data.user._id, token: res.body.data.token };
};

export const createApplication = (ownerId, overrides = {}) =>
  Application.create({
    userId: ownerId,
    companyName: "Company ABC",
    position: "Junior Software Developer",
    status: "Applied",
    dateApplied: "2022-12-31",
    source: "JobStreet",
    jobLink: "https://test.com",
    hasCoverLetter: false,
    applicationMethod: "JobStreet",
    notes: "This is a note for testing",
    ...overrides,
  });
