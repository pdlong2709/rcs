const mongoose = require("mongoose");

const DrivingLicenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  frontImage: { type: String, require: true },
  backImage: { type: String, required: true },
  expiryDate: {type: Date, require: true},
  issueDate: {type: Date, require: true}
});

module.exports = mongoose.model("DrivingLicense", DrivingLicenseSchema);
