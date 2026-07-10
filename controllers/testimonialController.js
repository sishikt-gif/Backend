import Testimonial from "../models/Testimonial.js";

// ======================================
// Get All Testimonials
// ======================================

export const getTestimonials = async (req, res) => {
  try {

    const testimonials = await Testimonial.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: testimonials.length,
      testimonials,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch testimonials",
    });

  }
};

// ======================================
// Add Testimonial
// ======================================

export const addTestimonial = async (req, res) => {
  try {

    const {
      name,
      company,
      designation,
      rating,
      review,
      featured,
      status,
    } = req.body;

    const testimonial = await Testimonial.create({
      name,
      company,
      designation,
      rating,
      review,
      featured,
      status,
      image: "",
    });

    res.status(201).json({
      success: true,
      message: "Testimonial added successfully",
      testimonial,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to add testimonial",
    });

  }
};

// ======================================
// Update Testimonial
// ======================================

export const updateTestimonial = async (req, res) => {
  try {

    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Testimonial updated successfully",
      testimonial,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update testimonial",
    });

  }
};

// ======================================
// Delete Testimonial
// ======================================

export const deleteTestimonial = async (req, res) => {
  try {

    const testimonial = await Testimonial.findByIdAndDelete(
      req.params.id
    );

    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Testimonial deleted successfully",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete testimonial",
    });

  }
};