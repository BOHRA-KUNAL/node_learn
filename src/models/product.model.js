const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    feature_image: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
    },
    size: {
      type: [String],
      enum: ["XS", "S", "M", "L", "XL"],
      required: true,
    },
    color: {
      type: [String],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Product", productSchema);
