const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  vehicleNumber: {
    type: String,
    required: true,
    unique: true
  },
  capacity: {
    type: Number,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Vehicle", vehicleSchema);