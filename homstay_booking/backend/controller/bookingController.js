const razorpay = require("../config/razorpay");
const Booking = require("../models/Booking");

// Create Razorpay order
const createOrder = async (req, res) => {
  const { amount } = req.body;

  try {
    const options = {
      amount: amount * 100, // amount in paisa
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ success: false, error: "Order creation failed" });
  }
};

// Save booking after payment success
const confirmBooking = async (req, res) => {
  const { name, email, phone, homestayId, checkIn, checkOut, totalAmount, paymentId, orderId } = req.body;

  try {
    const newBooking = new Booking({
      name,
      email,
      phone,
      homestayId,
      checkIn,
      checkOut,
      totalAmount,
      paymentId,
      orderId,
      status: "paid",
    });

    await newBooking.save();
    res.status(201).json({ success: true, message: "Booking confirmed" });
  } catch (error) {
    console.error("Booking save error:", error);
    res.status(500).json({ success: false, error: "Booking save failed" });
  }
};

module.exports = { createOrder, confirmBooking };
