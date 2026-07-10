import Portfolio from "../models/Portfolio.js";

// ======================================
// Get All Portfolio
// ======================================

export const getPortfolio = async (req, res) => {
  try {

    const portfolio = await Portfolio.find().sort({
      order: 1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: portfolio.length,
      portfolio,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch portfolio",
    });

  }
};

// ======================================
// Add Portfolio
// ======================================

export const addPortfolio = async (req, res) => {
  try {

    const {
      title,
      category,
      client,
      description,
      projectUrl,
      featured,
      status,
      order,
    } = req.body;

    const portfolio = await Portfolio.create({
      title,
      category,
      client,
      description,
      projectUrl,
      featured,
      status,
      order,
      image: "",
    });

    res.status(201).json({
      success: true,
      message: "Portfolio added successfully",
      portfolio,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to add portfolio",
    });

  }
};

// ======================================
// Update Portfolio
// ======================================

export const updatePortfolio = async (req, res) => {
  try {

    const portfolio = await Portfolio.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Portfolio updated successfully",
      portfolio,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update portfolio",
    });

  }
};

// ======================================
// Delete Portfolio
// ======================================

export const deletePortfolio = async (req, res) => {
  try {

    const portfolio = await Portfolio.findByIdAndDelete(
      req.params.id
    );

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Portfolio deleted successfully",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete portfolio",
    });

  }
};