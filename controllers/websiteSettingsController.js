import WebsiteSettings from "../models/WebsiteSettings.js";

// ======================================
// Get Website Settings
// ======================================

export const getWebsiteSettings = async (req, res) => {
  try {

    let settings = await WebsiteSettings.findOne();

    if (!settings) {
      settings = await WebsiteSettings.create({});
    }

    res.status(200).json({
      success: true,
      settings,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch website settings",
    });

  }
};

// ======================================
// Update Website Settings
// ======================================

export const updateWebsiteSettings = async (req, res) => {
  try {

    let settings = await WebsiteSettings.findOne();

    if (!settings) {
      settings = await WebsiteSettings.create(req.body);
    } else {
      settings = await WebsiteSettings.findByIdAndUpdate(
        settings._id,
        req.body,
        {
          new: true,
        }
      );
    }

    res.status(200).json({
      success: true,
      message: "Website settings updated successfully",
      settings,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update website settings",
    });

  }
};