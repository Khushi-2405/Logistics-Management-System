const mongoose = require("mongoose");

const depotSchema = new mongoose.Schema(
  {
    depotName: {
      type: String,
      required: true,
      trim: true
    },
    contactPerson: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    address: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Depot", depotSchema);