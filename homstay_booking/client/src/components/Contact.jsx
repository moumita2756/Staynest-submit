import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const Contact = () => {
  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4 fw-bold" style={{ color: "#2C3E50" }}>
        📍 Contact Us
      </h2>
      <p className="text-center mb-5 text-muted">
        We’re here to help you with your homestay bookings and questions.
      </p>

      <Row className="justify-content-center">
        <Col md={8}>
          <Card
            className="p-4 shadow-lg border-0 text-white"
            style={{
              backgroundColor: "#007BFF",
              borderRadius: "15px",
              lineHeight: "1.8",
            }}
          >
            <h4 className="fw-bold mb-3">Contact Information</h4>
            <p>
              <strong>📍 Address:</strong> XYZ Street, City, India
            </p>
            <p>
              <strong>📞 Phone:</strong> +91 9876543210
            </p>
            <p>
              <strong>📧 Email:</strong> support@homestay.com
            </p>
            <p>
              <strong>🌐 Website:</strong> www.homestaybooking.com
            </p>
            <hr className="border-light" />
            <p className="mb-0">
              We aim to respond to all inquiries within <strong>24 hours</strong>.
            </p>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;

