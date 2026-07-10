import Pricing from "../models/Pricing.js";

// ======================================
// Get All Pricing
// ======================================

export const getPricing = async (req, res) => {
  try {

    const pricing = await Pricing.find().sort({
      order: 1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: pricing.length,
      pricing,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch pricing",
    });

  }
};

// ======================================
// Add Pricing
// ======================================

export const addPricing = async (req, res) => {
  try {

    const {
      serviceName,
      category,
      marketPrice,
      hapiniPrice,
      description,
      status,
      order,
    } = req.body;

    const pricing = await Pricing.create({
      serviceName,
      category,
      marketPrice,
      hapiniPrice,
      description,
      status,
      order,
    });

    res.status(201).json({
      success: true,
      message: "Pricing added successfully",
      pricing,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to add pricing",
    });

  }
};

// ======================================
// Update Pricing
// ======================================

export const updatePricing = async (req, res) => {
  try {

    const pricing = await Pricing.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!pricing) {
      return res.status(404).json({
        success: false,
        message: "Pricing not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Pricing updated successfully",
      pricing,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update pricing",
    });

  }
};

// ======================================
// Delete Pricing
// ======================================

export const deletePricing = async (req, res) => {
  try {

    const pricing = await Pricing.findByIdAndDelete(
      req.params.id
    );

    if (!pricing) {
      return res.status(404).json({
        success: false,
        message: "Pricing not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Pricing deleted successfully",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete pricing",
    });

  }
};