import User from "../models/User.js";
import Service from "../models/Service.js";
import Team from "../models/Team.js";
import Testimonial from "../models/Testimonial.js";
import Portfolio from "../models/Portfolio.js";
import Contact from "../models/Contact.js";

export const getDashboardStats = async (req, res) => {
  try {

    const [
      totalUsers,
      totalServices,
      totalTeam,
      totalTestimonials,
      totalPortfolio,
      totalLeads,
    ] = await Promise.all([
      User.countDocuments({ role: "user" }),
      Service.countDocuments(),
      Team.countDocuments(),
      Testimonial.countDocuments(),
      Portfolio.countDocuments(),
      Contact.countDocuments(),
    ]);

    res.status(200).json({
      success: true,

      stats: {
        totalUsers,
        totalServices,
        totalTeam,
        totalTestimonials,
        totalPortfolio,
        totalLeads,
      },
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to load dashboard",
    });

  }
};