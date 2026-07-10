import express from "express";

import {
  getPortfolio,
  addPortfolio,
  updatePortfolio,
  deletePortfolio,
} from "../controllers/portfolioController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ======================================
// Portfolio Routes
// ======================================

// Get All Portfolio
router.get("/", authMiddleware, getPortfolio);

// Add Portfolio
router.post("/", authMiddleware, addPortfolio);

// Update Portfolio
router.put("/:id", authMiddleware, updatePortfolio);

// Delete Portfolio
router.delete("/:id", authMiddleware, deletePortfolio);

export default router;