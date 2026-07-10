const express = require("express");
const router = express.Router();

const {
  createBusiness,
  getBusinesses,
  getBusinessById,
  approveBusiness,
  rejectBusiness,
  deleteBusiness,
} = require("../controllers/businessController");

// Register Business
router.post("/", createBusiness);

// Get All Businesses
router.get("/", getBusinesses);

// Get Single Business
router.get("/:id", getBusinessById);

// Approve Business
router.put("/:id/approve", approveBusiness);

// Reject Business
router.put("/:id/reject", rejectBusiness);

// Delete Business
router.delete("/:id", deleteBusiness);

export default router;