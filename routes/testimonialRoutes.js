import express from "express";

import {
  getTestimonials,
  addTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from "../controllers/testimonialController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ======================================
// Testimonial Routes
// ======================================

// Get All Testimonials
router.get("/", authMiddleware, getTestimonials);

// Add Testimonial
router.post("/", authMiddleware, addTestimonial);

// Update Testimonial
router.put("/:id", authMiddleware, updateTestimonial);

// Delete Testimonial
router.delete("/:id", authMiddleware, deleteTestimonial);

export default router;