
import React, { useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { homestayId, name: homestayName, price } = location.state || {};

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      const amount = price;

      // 1. Create Razorpay order
      const { data } = await axios.post('http://localhost:5700/api/bookings/create-order', { amount });

      const options = {
        key: 'rzp_test_gO5KP7KtXxaeUT',
        amount: amount * 100,
        currency: "INR",
        name: "StayNest",
        description: `Booking for ${homestayName}`,
        order_id: data.order.id,
        handler: async function (response) {
          // 2. Save booking info on payment success
          await axios.post('http://localhost:5700/api/bookings/confirm-booking', {
            name: form.name,
            email: form.email,
            phone: form.phone,
            homestayId,
            checkIn: form.checkIn,
            checkOut: form.checkOut,
            totalAmount: amount,
            paymentId: response.razorpay_payment_id,
            orderId: data.order.id,
          });

          alert("Payment Successful!");
          
        navigate('/bookings', {
            state: {
              name: form.name,
              email: form.email,
              phone: form.phone,
              homestayName,
              checkIn: form.checkIn,
              checkOut: form.checkOut,
              totalAmount: amount
            }
          });
        },
        
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone
        },
        theme: { color: "#007bff" }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment Error", error);
      alert("Payment failed!");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: '100vh' }}
    >
      <form
        onSubmit={handlePayment}
        className="p-4 border rounded shadow"
        style={{ width: '100%', maxWidth: '400px' }}
      >
        <h3 className="text-center mb-4">Confirm Your Booking</h3>
        <p><strong>Homestay:</strong> {homestayName}</p>
        <p><strong>Price:</strong> ₹{price} per night</p>

        <div className="form-group mb-3">
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Enter your name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group mb-3">
          <label>Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Enter your email"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group mb-3">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            className="form-control"
            placeholder="Enter your phone"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group mb-3">
          <label>Check-in Date</label>
          <input
            type="date"
            name="checkIn"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group mb-4">
          <label>Check-out Date</label>
          <input
            type="date"
            name="checkOut"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">Pay ₹{price}</button>
      </form>
    </div>
  );
};

export default PaymentPage;
