import mongoose from "mongoose";

const websiteSettingsSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      default: "HapiniPR",
    },

    email: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    logo: {
      type: String,
      default: "",
    },

    favicon: {
      type: String,
      default: "",
    },

    facebook: {
      type: String,
      default: "",
    },

    instagram: {
      type: String,
      default: "",
    },

    linkedin: {
      type: String,
      default: "",
    },

    twitter: {
      type: String,
      default: "",
    },

    youtube: {
      type: String,
      default: "",
    },

    whatsapp: {
      type: String,
      default: "",
    },

    metaTitle: {
      type: String,
      default: "",
    },

    metaDescription: {
      type: String,
      default: "",
    },

    footerText: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const WebsiteSettings = mongoose.model(
  "WebsiteSettings",
  websiteSettingsSchema
);

export default WebsiteSettings;