const express = require("express");
const router = express.Router();
const Inquiry = require("../models/Inquiry");

// Helper: Send instant email notification via Brevo HTTP API
const sendBrevoNotification = async (inquiry) => {
  if (!process.env.BREVO_API_KEY || !process.env.SENDER_EMAIL) return;

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": process.env.BREVO_API_KEY,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: {
        name: "Suma International India",
        email: process.env.SENDER_EMAIL,
      },
      to: [
        {
          email: "sumainternational2026@gmail.com",
          name: " Suma International",
        },
      ],
      replyTo: {
        email: inquiry.email,
        name: inquiry.fullName,
      },
      subject: `New ${inquiry.serviceCategory} Inquiry - ${inquiry.fullName}`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #0B2545; color: #ffffff; padding: 18px 24px;">
            <h2 style="margin: 0; font-size: 18px;">New Trade / Logistics Inquiry</h2>
            <p style="margin: 4px 0 0; font-size: 12px; color: #D99B26;"> SUMA INTERNATIONAL, INDIA</p>
          </div>
          <div style="padding: 20px 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
            <p><strong>Full Name:</strong> ${inquiry.fullName}</p>
            <p><strong>Company:</strong> ${inquiry.companyName || "Not specified"}</p>
            <p><strong>Business Email:</strong> ${inquiry.email}</p>
            <p><strong>Phone / WhatsApp:</strong> ${inquiry.phone}</p>
            <p><strong>Service Required:</strong> ${inquiry.serviceCategory}</p>
            <p><strong>Route / Port / Commodity:</strong> ${inquiry.shipmentRoute || "Not specified"}</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
            <p><strong>Requirement Details:</strong><br/>${inquiry.message}</p>
          </div>
        </div>
      `,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Brevo API Error: ${errText}`);
  }
};

// @route   POST /api/inquiries
// @desc    Submit a new trade/freight consultation inquiry
router.post("/", async (req, res) => {
  try {
    const {
      fullName,
      companyName,
      email,
      phone,
      serviceCategory,
      shipmentRoute,
      message,
    } = req.body;

    if (!fullName || !email || !phone || !serviceCategory || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const newInquiry = await Inquiry.create({
      fullName,
      companyName,
      email,
      phone,
      serviceCategory,
      shipmentRoute,
      message,
    });

    try {
      await sendBrevoNotification(newInquiry);
    } catch (mailErr) {
      console.error("Brevo email delivery warning:", mailErr.message);
    }

    return res.status(201).json({
      success: true,
      message: "Inquiry registered successfully!",
      data: newInquiry,
    });
  } catch (error) {
    console.error("Inquiry submission error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while submitting inquiry.",
    });
  }
});

// @route   GET /api/inquiries
// @desc    Get all inquiries for Admin Dashboard
router.get("/", async (req, res) => {
  try {
    const adminPass = (req.headers["x-admin-password"] || "").trim();
    const expectedPass = (process.env.ADMIN_PASSWORD || "").trim();

    if (!adminPass || adminPass !== expectedPass) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized access" });
    }

    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    return res.json({ success: true, data: inquiries });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch inquiries" });
  }
});

// @route   PATCH /api/inquiries/:id/status
// @desc    Update lead status in Admin Dashboard
router.patch("/:id/status", async (req, res) => {
  try {
    const adminPass = (req.headers["x-admin-password"] || "").trim();
    const expectedPass = (process.env.ADMIN_PASSWORD || "").trim();

    if (!adminPass || adminPass !== expectedPass) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized access" });
    }

    const { status } = req.body;
    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    );

    return res.json({ success: true, data: updated });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to update status" });
  }
});

// @route   DELETE /api/inquiries/:id
// @desc    Delete an inquiry from Admin Dashboard
router.delete("/:id", async (req, res) => {
  try {
    const adminPass = (req.headers["x-admin-password"] || "").trim();
    const expectedPass = (process.env.ADMIN_PASSWORD || "").trim();

    if (!adminPass || adminPass !== expectedPass) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized access" });
    }

    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Inquiry not found" });
    }

    return res.json({ success: true, message: "Inquiry deleted successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to delete inquiry" });
  }
});

module.exports = router;
