import express from "express";

import {
  getWebsiteSettings,
  updateWebsiteSettings,
} from "../controllers/websiteSettingsController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Get Website Settings
router.get("/", authMiddleware, getWebsiteSettings);

// Update Website Settings
router.put("/", authMiddleware, updateWebsiteSettings);

export default router;