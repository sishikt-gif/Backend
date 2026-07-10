import Service from "../models/Service.js";

// ======================================
// Get All Services
// ======================================

export const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: services.length,
      services,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch services",
    });

  }
};

// ======================================
// Add Service
// ======================================

export const addService = async (req, res) => {

  try {

    const {
      name,
      category,
      price,
      description,
      status,
    } = req.body;

    const service = await Service.create({
      name,
      category,
      price,
      description,
      status,
      image: "",
    });

    res.status(201).json({
      success: true,
      message: "Service Added Successfully",
      service,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to Add Service",
    });

  }

};

// ======================================
// Update Service
// ======================================

export const updateService = async (req, res) => {

  try {

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service Updated Successfully",
      service,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to Update Service",
    });

  }

};

// ======================================
// Delete Service
// ======================================

export const deleteService = async (req, res) => {

  try {

    const service = await Service.findByIdAndDelete(
      req.params.id
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service Deleted Successfully",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to Delete Service",
    });

  }

};