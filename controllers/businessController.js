const Business = require("../models/Business");

// ==========================
// Register Business
// ==========================
// const createBusiness = async (req, res) => {
//   try {
//     const business = await Business.create(req.body);

//     res.status(201).json({
//       success: true,
//       message: "Business Registered Successfully",
//       data: business,
//     });
//   } catch (error) {
//     console.error(error);

//     res.status(500).json({
//       success: false,
//       message: "Server Error",
//     });
//   }
// };

const createBusiness = async (req, res) => {
  console.log("Incoming Body:", req.body);

  try {
    const business = await Business.create(req.body);

    console.log("Saved Business:", business);

    return res.status(201).json({
      success: true,
      message: "Business Registered Successfully",
      data: business,
    });
  } catch (error) {
    console.error("Business Create Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Businesses
// ==========================
const getBusinesses = async (req, res) => {
  try {
    const businesses = await Business.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: businesses.length,
      data: businesses,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ==========================
// Get Single Business
// ==========================
const getBusinessById = async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({
        success: false,
        message: "Business Not Found",
      });
    }

    res.status(200).json({
      success: true,
      data: business,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ==========================
// Approve Business
// ==========================
const approveBusiness = async (req, res) => {
  try {
    const business = await Business.findByIdAndUpdate(
      req.params.id,
      {
        status: "Approved",
      },
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Business Approved Successfully",
      data: business,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ==========================
// Reject Business
// ==========================
const rejectBusiness = async (req, res) => {
  try {
    const business = await Business.findByIdAndUpdate(
      req.params.id,
      {
        status: "Rejected",
      },
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Business Rejected Successfully",
      data: business,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ==========================
// Delete Business
// ==========================
const deleteBusiness = async (req, res) => {
  try {
    await Business.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Business Deleted Successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  createBusiness,
  getBusinesses,
  getBusinessById,
  approveBusiness,
  rejectBusiness,
  deleteBusiness,
};