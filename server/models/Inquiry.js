const mongoose = require('mongoose');

// Schema for storing client freight, sourcing, and LC consultation inquiries
const inquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    companyName: {
      type: String,
      trim: true,
      default: 'Individual / Not Specified',
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Contact number is required'],
      trim: true,
    },
    serviceCategory: {
      type: String,
      required: true,
      enum: [
        'India Sourcing & Supplier Negotiation',
        'Import & Export Logistics (Air/Sea/Road)',
        'International Supply Chain Management',
        'Third-Country Trade & Cargo Movement',
        'Project Cargo Movement',
        'Letter of Credit (LC) & FEMA Banking',
        'Cost Optimization & Duty/FTA Consultancy',
        'General Trade Inquiry',
      ],
      default: 'General Trade Inquiry',
    },
    shipmentRoute: {
      type: String,
      trim: true,
      default: 'Not Specified',
    },
    message: {
      type: String,
      required: [true, 'Requirement details are required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['New', 'In Progress', 'Quoted', 'Closed'],
      default: 'New',
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

module.exports = mongoose.model('Inquiry', inquirySchema);