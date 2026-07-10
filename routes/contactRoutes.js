import express from "express";

import {
  getContacts,
  createContact,
  deleteContact,
} from "../controllers/contactController.js";

const router = express.Router();

// Get All Contacts
router.get("/", getContacts);

// Create Contact
router.post("/", createContact);

// Delete Contact
router.delete("/:id", deleteContact);

export default router;