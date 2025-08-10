const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectdb = require("./config/db");
const homestayRoutes = require("./routes/homestayRoutes");
const bookingRoutes = require('./routes/bookingRoutes'); 
const authRoutes = require("./routes/authRoutes");

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectdb();

// Initialize Express app
const app = express();


// Middleware (Allow frontend to access backend)
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json()); // Parse incoming JSON
              


// Routes
app.use("/api/homestays", homestayRoutes); // Homestay route endpoint
app.use('/api/bookings', bookingRoutes);
app.use("/api/auth",authRoutes);

// Set port from environment or use 5700
const PORT = process.env.PORT || 5700;

// Start server
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
