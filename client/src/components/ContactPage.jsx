import React, { useState } from "react";
import axios from "axios";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    success: "",
    error: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: "", error: "" });

    try {
      const payload = {
        ...formData,
        serviceCategory: "General Trade Inquiry",
        shipmentRoute: "General Contact Message",
      };
      const res = await axios.post("/api/inquiries", payload);
      if (res.data.success) {
        setStatus({
          loading: false,
          success:
            "Thank you for reaching out. Our Faridabad corporate desk will connect with you shortly.",
          error: "",
        });
        setFormData({
          fullName: "",
          companyName: "",
          email: "",
          phone: "",
          message: "",
        });
      }
    } catch (err) {
      setStatus({
        loading: false,
        success: "",
        error:
          err.response?.data?.message ||
          "Unable to send message right now. Please call or email us.",
      });
    }
  };

  const whatsappUrl = `https://wa.me/919220194216?text=${encodeURIComponent(
    "Hello  Suma International, I would like to connect with your team.",
  )}`;

  return (
    <section className="py-16 bg-hex-pattern border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D99B26]">
            Corporate Office & Support
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2545]">
            Contact {COMPANY_INFO.legalName}
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Have a general query, partnership proposal, or compliance question?
            Reach our Faridabad headquarters directly via phone, email,
            WhatsApp, or the form below.
          </p>
        </div>

        {/* 4 Contact Info Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-[#0B2545] text-[#D99B26] flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Office Address
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-slate-800 leading-relaxed">
              {COMPANY_INFO.address}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-[#0B2545] text-[#D99B26] flex items-center justify-center mb-4">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Phone & WhatsApp
            </h3>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="mt-1.5 block text-base font-extrabold text-[#0B2545] hover:text-[#D99B26]"
            >
              {COMPANY_INFO.phone}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-[#0B2545] text-[#D99B26] flex items-center justify-center mb-4">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Email Desk
            </h3>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="mt-1.5 block text-sm font-bold text-[#0B2545] hover:text-[#D99B26] break-all"
            >
              {COMPANY_INFO.email}
            </a>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-[#0B2545] text-[#D99B26] flex items-center justify-center mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Working Hours
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-slate-800">
              Monday – Saturday
              <span className="block text-xs font-normal text-slate-500 mt-0.5">
                9:30 AM – 7:00 PM IST
              </span>
            </p>
          </div>
        </div>

        {/* Bottom Grid: Google Map + Simple General Inquiry Form */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Map Box */}
          <div className="lg:col-span-5 bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col">
            <div className="bg-[#0B2545] text-white px-6 py-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#D99B26]">
                Location Map — Sector 89, Faridabad
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Piyush Heights, Faridabad, Haryana
              </p>
            </div>
            <iframe
              title="Suma International Office Location"
              src="https://www.google.com/maps?q=Piyush+Heights,+Sector+89,+Faridabad,+Haryana+121002&output=embed"
              className="w-full flex-1 min-h-[320px] border-0"
              loading="lazy"
            />
          </div>

          {/* General Message Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#0B2545]">
              Send Us a Direct Message
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              For specific freight rates or LC quotes, use our dedicated Request
              Quote page.
            </p>

            {status.success && (
              <div className="mt-5 p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-800 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p>{status.success}</p>
              </div>
            )}

            {status.error && (
              <div className="mt-5 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3 text-red-800 text-sm">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <p>{status.error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Organization Name"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can our team assist you?"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                />
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#133866] text-white font-bold text-sm px-7 py-3 rounded-lg shadow border-b-2 border-[#D99B26] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#D99B26]" />
                <span>{status.loading ? "Sending..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
