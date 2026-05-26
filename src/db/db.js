import { config } from "dotenv";
import mongoose from "mongoose";

async function connectDB() {
  try {
    config();
    console.log(process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to DB");
  } catch (err) {
    console.log(err);
  }
}

export default connectDB;
