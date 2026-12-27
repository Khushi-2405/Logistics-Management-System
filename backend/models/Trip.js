const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(
  {
    vehicleNumber: {
      type: String,
      required: true
    },
    driverName: {
      type: String,
      required: true
    },
    agencyName: {
      type: String,
      required: true
    },
    loadingDate: {
      type: Date,
      required: true
    },
    deliveryDate: {
      type: Date
    },
    cylinderQuantity: {
      type: Number,
      required: true
    },
    freightAmount: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ["Pending", "Completed"],
      default: "Pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trip", tripSchema);