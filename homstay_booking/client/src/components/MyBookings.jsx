import React from 'react';
import { useLocation } from 'react-router-dom';

const MyBookings = () => {
  const location = useLocation();
  const booking = location.state;

  if (!booking) {
    return (
      <div className="container text-center mt-5">
        <h3>No booking info found</h3>
        <p>You may not have completed a booking or came directly to this page.</p>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg p-4">
            <h3 className="text-center mb-4 text-primary">Booking Details</h3>
            
            <div className="mb-3">
              <strong>Name:</strong> {booking.name}
            </div>
            <div className="mb-3">
              <strong>Email:</strong> {booking.email}
            </div>
            <div className="mb-3">
              <strong>Phone:</strong> {booking.phone}
            </div>
            <div className="mb-3">
              <strong>Homestay:</strong> {booking.homestayName}
            </div>
            <div className="mb-3">
              <strong>Check-in:</strong> {booking.checkIn}
            </div>
            <div className="mb-3">
              <strong>Check-out:</strong> {booking.checkOut}
            </div>
            <div className="mb-3">
              <strong>Total Amount Paid:</strong> ₹{booking.totalAmount}
            </div>

            <div className="text-center mt-4">
              <span className="badge bg-success p-2">Payment Successful</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
