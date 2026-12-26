import "dotenv/config";
import mongoose from "mongoose";
import connectDatabase from "../src/config/database.js";
import User from "../src/models/User.js";

const { USER_EMAIL, USER_PASSWORD } = process.env;

const seedUser = async () => {
  if (!USER_EMAIL || !USER_PASSWORD) {
    throw new Error(
      "Populate USER_EMAIL and USER_PASSWORD in .env",
    );
  }

  await connectDatabase();

  const email = USER_EMAIL.trim().toLowerCase();

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    console.log("An account with this email already exists. Nothing created.");
    return;
  }

  try {
    await User.create({
      email,
      password: USER_PASSWORD,
    });
    console.log("Account created!");
  } catch (err) {
    if (err.code === 11000) {
      console.log("An account with this email already exists. Nothing created.");
      return;
    }
    throw err;
  }
};

seedUser()
  .catch((err) => {
    console.error("Seed failed: ", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
