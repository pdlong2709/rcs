const mongoose = require("mongoose");

const OwnerSchema = new mongoose.Schema({
  car: { type: mongoose.Schema.Types.ObjectId, ref: "Car" },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  bankAccount: { type: String, required: true },
  taxCode: { type: String, required: true },
});

module.exports = mongoose.model("Owner", OwnerSchema);
