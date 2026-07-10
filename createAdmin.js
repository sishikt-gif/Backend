import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import connectDB from "./config/db.js";
import User from "./models/User.js";

const createAdmin = async () => {
  try {
    await connectDB();

    const existingAdmin = await User.findOne({
      email: "admin@hapinipr.com",
    });

    if (existingAdmin) {
      console.log("✅ Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(
      "Admin@123",
      10
    );

    await User.create({
      fullName: "Super Admin",
      email: "admin@hapinipr.com",
      phone: "9999999999",
      password: hashedPassword,
      role: "admin",
      isVerified: true,
    });

    console.log("🎉 Super Admin Created Successfully");

    process.exit();

  } catch (error) {

    console.error(error);

    process.exit(1);

  }
};

createAdmin();