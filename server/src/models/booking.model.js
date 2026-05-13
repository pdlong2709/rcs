const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  driverInfo: { type: String, required: true },
  paymentMethod: { type: String, required: true },
  transactionRef: { type: String, unique: true },
  status: {
    type: String,
    enum: ["pending", "confirmed", "cancelled", "completed", "paid"],
    default: "pending",
  },
  pickupLocation: {type: String, require: true},
  car: { type: mongoose.Schema.Types.ObjectId, ref: "Car", required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

module.exports = mongoose.model("Booking", BookingSchema);
