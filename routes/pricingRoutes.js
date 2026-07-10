import express from "express";

import {
  getPricing,
  addPricing,
  updatePricing,
  deletePricing,
} from "../controllers/pricingController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ======================================
// Pricing Routes
// ======================================

// Get All Pricing
router.get("/", authMiddleware, getPricing);

// Add Pricing
router.post("/", authMiddleware, addPricing);

// Update Pricing
router.put("/:id", authMiddleware, updatePricing);

// Delete Pricing
router.delete("/:id", authMiddleware, deletePricing);

export default router;