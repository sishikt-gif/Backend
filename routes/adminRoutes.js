import express from "express";

import {
  loginAdmin,
  getAdminProfile,
} from "../controllers/adminController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ==============================
// Admin Authentication
// ==============================

// Login
router.post("/login", loginAdmin);

// Profile
router.get(
  "/profile",
  authMiddleware,
  getAdminProfile
);

export default router;