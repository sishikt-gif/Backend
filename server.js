import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

// Routes
import adminRoutes from "./routes/adminRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import websiteSettingsRoutes from "./routes/websiteSettingsRoutes.js";
import pricingRoutes from "./routes/pricingRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

const app = express();

// ==============================
// Database
// ==============================

connectDB();

// ==============================
// Middlewares
// ==============================

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================
// API Routes
// ==============================

app.use("/api/auth", authRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/contact", contactRoutes);

app.use("/api/services", serviceRoutes);

app.use("/api/team", teamRoutes);

app.use("/api/testimonials", testimonialRoutes);

app.use("/api/website-settings", websiteSettingsRoutes);

app.use("/api/pricing", pricingRoutes);

app.use("/api/portfolio", portfolioRoutes);

app.use("/api/dashboard", dashboardRoutes);

// ==============================
// Health Check
// ==============================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 HapiniPR Backend Running Successfully",
  });
});

// ==============================
// 404
// ==============================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// ==============================
// Start Server
// ==============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server Running on Port ${PORT}`);
});