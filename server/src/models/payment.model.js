const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  paymentDate: { type: Date, required: true },
  amount: { type: Number, required: true },
  status: { type: String, require: true },
  type: { type: String }, // "deposit", "booking_payment", "refund"
  vnp_OrderInfo: { type: String },
  vnp_TransactionNo: { type: String },
  vnp_CreateDate: { type: String },
  vnp_TxnRef: { type: String },
});

module.exports = mongoose.model('Payment', PaymentSchema);