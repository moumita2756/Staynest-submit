
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  homestayId: String,
  checkIn: Date,
  checkOut: Date,
  totalAmount: Number,
  paymentId: String,
  orderId: String,
  status: {
    type: String,
    enum: ["created", "paid", "failed"],
    default: "created",
  },
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
