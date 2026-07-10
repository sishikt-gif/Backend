import Contact from "../models/Contact.js";

// ==========================
// GET ALL CONTACTS
// ==========================

export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });

  } catch (error) {

    console.error("Get Contacts Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ==========================
// CREATE CONTACT
// ==========================

export const createContact = async (req, res) => {
  try {

    const {
      name,
      email,
      company,
      phone,
      service,
      message,
    } = req.body;

    if (!name || !email || !phone || !service) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const contact = await Contact.create({
      name,
      email,
      company,
      phone,
      service,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Lead submitted successfully.",
      data: contact,
    });

  } catch (error) {

    console.error("Create Contact Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ==========================
// DELETE CONTACT
// ==========================

export const deleteContact = async (req, res) => {
  try {

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Lead not found.",
      });
    }

    await Contact.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Lead deleted successfully.",
    });

  } catch (error) {

    console.error("Delete Contact Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ==========================
// UPDATE STATUS
// ==========================

export const updateStatus = async (req, res) => {
  try {

    const { status } = req.body;

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Lead not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Status updated successfully.",
      data: contact,
    });

  } catch (error) {

    console.error("Update Status Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};