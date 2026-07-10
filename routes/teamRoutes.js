import express from "express";

import {
  getTeamMembers,
  addTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from "../controllers/teamController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ==============================
// Team Routes
// ==============================

// Get All Team Members
router.get("/", authMiddleware, getTeamMembers);

// Add Team Member
router.post("/", authMiddleware, addTeamMember);

// Update Team Member
router.put("/:id", authMiddleware, updateTeamMember);

// Delete Team Member
router.delete("/:id", authMiddleware, deleteTeamMember);

export default router;