import express from "express";

import {
  getServices,
  addService,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Get All Services
router.get("/", getServices);

// Add Service
router.post("/", authMiddleware, addService);

// Update Service
router.put("/:id", authMiddleware, updateService);

// Delete Service
router.delete("/:id", authMiddleware, deleteService);

export default router;