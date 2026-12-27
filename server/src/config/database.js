import mongoose from "mongoose";

mongoose.set("sanitizeFilter", true);

let connection = null;

const connectDatabase = async () => {
  if (connection && mongoose.connection.readyState === 1) {
    return connection;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not defined");
  }

  connection = await mongoose.connect(process.env.MONGODB_URI);

  console.log("MongoDB connected successfully");

  return connection;
};

export default connectDatabase;
