import Team from "../models/Team.js";

// ======================================
// Get All Team Members
// ======================================

export const getTeamMembers = async (req, res) => {
  try {
    const members = await Team.find().sort({
      order: 1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: members.length,
      members,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch team members",
    });

  }
};

// ======================================
// Add Team Member
// ======================================

export const addTeamMember = async (req, res) => {
  try {

    const {
      name,
      designation,
      bio,
      email,
      phone,
      linkedin,
      instagram,
      twitter,
      status,
      order,
    } = req.body;

    const member = await Team.create({
      name,
      designation,
      bio,
      email,
      phone,
      linkedin,
      instagram,
      twitter,
      status,
      order,
      image: "",
    });

    res.status(201).json({
      success: true,
      message: "Team member added successfully",
      member,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to add team member",
    });

  }
};

// ======================================
// Update Team Member
// ======================================

export const updateTeamMember = async (req, res) => {
  try {

    const member = await Team.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Team member not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Team member updated successfully",
      member,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update team member",
    });

  }
};

// ======================================
// Delete Team Member
// ======================================

export const deleteTeamMember = async (req, res) => {
  try {

    const member = await Team.findByIdAndDelete(
      req.params.id
    );

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Team member not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Team member deleted successfully",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete team member",
    });

  }
};