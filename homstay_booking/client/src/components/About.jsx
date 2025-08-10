
import React from 'react';

const About = () => {
  return (
    <div className="container py-5">
      <div className="card shadow p-4" style={{ backgroundColor: '#ccf8d8ff', borderRadius: '10px' }}>
        <h2 className="text-center text-primary mb-4">About StayNest</h2>

        <p className="lead text-muted text-center mb-4">
          StayNest is a smart and user-friendly web application that allows users to book comfortable homestays easily and securely.
        </p>

        <div className="row">
          <div className="col-md-6 mb-4">
            <h4>🎯 Our Mission</h4>
            <p>
              Our goal is to connect travelers with verified, affordable, and cozy homestay options across different destinations. Whether you're planning a solo trip, family vacation, or a business stay — StayNest ensures you find the perfect place with ease.
            </p>
          </div>

          <div className="col-md-6 mb-4">
            <h4>⚙️ Key Features</h4>
            <ul>
              <li>Real-time homestay listings</li>
              <li>Secure Razorpay payment integration</li>
              <li>Easy booking management</li>
              <li>Admin panel for homestay control</li>
              <li>Clean and modern UI/UX</li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-4">
          <p className="text-muted">
            StayNest is built as a solo MERN Stack project with ❤️ by a passionate developer.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
