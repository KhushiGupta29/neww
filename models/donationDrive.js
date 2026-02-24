const mongoose = require("mongoose");

const donationDriveSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,

  location: String,

  driveDate: {
    type: Date,
    required: true
  },

  lastDateToRegister: Date,

  googleFormLink: {
    type: String,
   
  },

  status: {
    type: String,
    enum: ["upcoming", "completed"],
    default: "upcoming"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("DonationDrive", donationDriveSchema);
