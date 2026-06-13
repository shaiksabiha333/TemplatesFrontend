const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema(
  {
    // Template Name
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // Template Category
    templateType: {
      type: String,
      default: "blank",
    },

    // Background Color
    background: {
      type: String,
      default: "#ffffff",
    },

    // Custom Uploaded Logo
    customLogo: {
      type: String,
      default: "",
    },

    // Template Blocks
    blocks: {
      type: Array,
      default: [],
    },

    // Generated HTML Content
    htmlContent: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Template",
  templateSchema
);