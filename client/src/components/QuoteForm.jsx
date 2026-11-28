import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const API_BASE = import.meta.env.VITE_API_URL || '';

const SERVICE_OPTIONS = [
  'India Sourcing & Supplier Negotiation',
  'Import & Export Logistics (Air/Sea/Road)',
  'International Supply Chain Management',
  'Third-Country Trade & Cargo Movement',
  'Project Cargo Movement',
  'Letter of Credit (LC) & FEMA Banking',
  'Cost Optimization & Duty/FTA Consultancy',
  'General Trade Inquiry',
];

const QuoteForm = ({ prefillData }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    serviceCategory: 'Import & Export Logistics (Air/Sea/Road)',
    shipmentRoute: '',
    message: '',
  });

  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  // Sync prefill data when user clicks Hero Quick Dock or Service Modal
  useEffect(() => {
    if (prefillData) {
      setFormData((prev) => ({
        ...prev,
        serviceCategory: prefillData.serviceCategory || prev.serviceCategory,
        shipmentRoute: prefillData.shipmentRoute || prev.shipmentRoute,
      }));
    }
  }, [prefillData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: '', error: '' });

    try {
      const response = await axios.post(`${API_BASE}/api/inquiries`, formData);
      if (response.data.success) {
        setStatus({
          loading: false,
          success: response.data.message,
          error: '',
        });
        setFormData({
          fullName: '',
          companyName: '',
          email: '',
          phone: '',
          serviceCategory: 'Import & Export Logistics (Air/Sea/Road)',
          shipmentRoute: '',
          message: '',
        });
      }
    } catch (err) {
      setStatus({
        loading: false,
        success: '',
        error:
          err.response?.data?.message ||
          'Unable to submit inquiry right now. Please call or email us directly.',
      });
    }
  };

  return (
    <section id="quote" className="py-20 bg-hex-pattern border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Corporate Contact Desk */}
          <div className="lg:col-span-5 bg-[#0B2545] text-white rounded-2xl p-8 sm:p-10 shadow-xl border-b-4 border-[#D99B26]">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D99B26]">
              Get In Touch
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold leading-tight">
              {COMPANY_INFO.legalName}
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Connect with our trade & logistics desk for freight quotations, supplier sourcing in India, third-country shipments, or LC documentation scrutiny.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#D99B26]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#D99B26]">
                    Registered Office
                  </h4>
                  <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#D99B26]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#D99B26]">
                    Direct Phone / WhatsApp
                  </h4>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="mt-1 block text-base font-bold text-white hover:text-[#D99B26]"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#D99B26]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#D99B26]">
                    Official Email
                  </h4>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-1 block text-sm font-semibold text-white hover:text-[#D99B26] break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#D99B26]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#D99B26]">
                    Response SLA
                  </h4>
                  <p className="mt-1 text-sm text-slate-200">
                    Mon – Sat: 9:30 AM – 7:00 PM IST (Quotes within 24 Business Hours)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation & Quote Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-slate-200">
            <h3 className="text-2xl font-extrabold text-[#0B2545]">
              Request a Freight or Trade Consultation
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Share your shipment, sourcing, or LC details below—our team will respond with a tailored solution.
            </p>

            {status.success && (
              <div className="mt-6 p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-800 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Inquiry Registered Successfully!</p>
                  <p className="mt-0.5">{status.success}</p>
                </div>
              </div>
            )}

            {status.error && (
              <div className="mt-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3 text-red-800 text-sm">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <p>{status.error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g., Rajesh Sharma"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="e.g., Apex Exports Pvt. Ltd."
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Phone / WhatsApp Number *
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

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Service Required *
                  </label>
                  <select
                    name="serviceCategory"
                    value={formData.serviceCategory}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0B2545]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Route / Port / Commodity
                  </label>
                  <input
                    type="text"
                    name="shipmentRoute"
                    value={formData.shipmentRoute}
                    onChange={handleChange}
                    placeholder="e.g., ICD Tughlakabad to Hamburg"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Requirement Details (Cargo Volume, INCOTERMS, LC Terms, or Product Specs) *
                </label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your cargo dimensions, target ports, sourcing requirement, or banking/compliance query..."
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                />
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0B2545] hover:bg-[#133866] disabled:opacity-60 text-white font-bold text-sm px-8 py-3.5 rounded-lg shadow-md border-b-2 border-[#D99B26] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#D99B26]" />
                <span>{status.loading ? 'Submitting Inquiry...' : 'Submit Inquiry to Trade Desk'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteForm;