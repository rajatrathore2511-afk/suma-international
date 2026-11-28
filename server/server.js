const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const inquiryRoutes = require("./routes/inquiryRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root Health Check Route
app.get("/", (req, res) => {
  res.json({
    company: "M/s. SUMA INTERNATIONAL, INDIA",
    status: "API Server Running",
    address: "D-214, Piyush Heights, Sector 89, Faridabad - 121002",
    contact: "sumainternational2026@gmail.comcom",
  });
});

// Inquiry & Lead Management Routes
app.use("/api/inquiries", inquiryRoutes);

// Connect to MongoDB & Start Server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
    app.listen(PORT, () => {
      console.log(
        `Suma International Server running on http://localhost:${PORT}`,
      );
    });
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err.message);
  });
