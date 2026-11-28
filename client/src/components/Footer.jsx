import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, ArrowUp } from "lucide-react";
import { COMPANY_INFO, SERVICES_DATA } from "../data/companyData";

const Footer = () => {
  const whatsappUrl = `https://wa.me/919220194216?text=${encodeURIComponent(
    "Hello  Suma International, I would like to inquire about your logistics & international trade services.",
  )}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0B2545] text-white relative overflow-hidden">
      {/* Main Corporate Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="bg-white inline-block p-2.5 rounded-lg mb-4">
              <img
                src={COMPANY_INFO.logoPath}
                alt={COMPANY_INFO.legalName}
                className="h-12 w-auto object-contain"
              />
            </div>
            <h3 className="text-lg font-extrabold tracking-wide text-white">
              {COMPANY_INFO.legalName}
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#D99B26]">
              {COMPANY_INFO.motto}
            </p>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Your trusted partner for Global Supply Chain Management, India
              Sourcing, Import-Export Logistics, Third-Country Trade, and
              FEMA-Compliant LC Solutions.
            </p>
          </div>

          {/* Core Services Column */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#D99B26] mb-4">
              Core Trade & Logistics Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {SERVICES_DATA.map((srv) => (
                <li key={srv.id}>
                  <Link
                    to="/services"
                    className="hover:text-[#D99B26] transition-colors"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Office Column */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#D99B26] mb-4">
              Corporate Headquarters
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D99B26] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#D99B26] shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="hover:text-white font-semibold"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#D99B26] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Policy Links */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-[#D99B26]">
              About Company
            </Link>
            <Link to="/why-us" className="hover:text-[#D99B26]">
              Compliance & Governance
            </Link>
            <Link to="/contact" className="hover:text-[#D99B26]">
              Contact Office
            </Link>
          </div>
          <p className="font-medium text-slate-300">
            © {new Date().getFullYear()} {COMPANY_INFO.legalName} — All Rights
            Reserved
          </p>
        </div>
      </div>

      {/* Animated Skyline, Flying Cargo Plane & Moving Container Truck Scene */}
      <div className="relative w-full h-36 bg-gradient-to-b from-[#0B2545] to-[#0d3b66] overflow-hidden select-none">
        {/* Flying Cargo Plane */}
        <div className="animate-plane absolute top-3 left-0 z-10 pointer-events-none">
          <svg width="95" height="32" viewBox="0 0 120 40" fill="none">
            <path
              d="M15 22 L75 18 L108 21 C113 22 113 25 107 26 L68 27 L42 36 L34 36 L50 27 L20 27 L10 32 L5 32 L12 24 L5 15 L11 15 Z"
              fill="#93c5fd"
              opacity="0.65"
            />
            <path
              d="M52 19 L36 7 L45 7 L66 18 Z"
              fill="#bfdbfe"
              opacity="0.55"
            />
          </svg>
        </div>

        {/* City Skyline & Warehouse Silhouette */}
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="absolute bottom-6 left-0 w-full h-24 text-white/25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          {/* Left Buildings & Port Cranes */}
          <rect x="30" y="45" width="45" height="65" />
          <rect x="85" y="25" width="55" height="85" />
          <rect x="150" y="55" width="60" height="55" />
          <path d="M240 110 L265 20 L335 20 M265 20 L225 45" />
          {/* Mid Skyline */}
          <rect x="370" y="40" width="50" height="70" />
          <rect x="430" y="18" width="65" height="92" />
          <rect x="505" y="50" width="75" height="60" />
          <rect x="610" y="35" width="55" height="75" />
          <rect x="680" y="60" width="85" height="50" />
          {/* Right Warehouses & Towers */}
          <rect x="810" y="30" width="60" height="80" />
          <rect x="880" y="48" width="70" height="62" />
          <path d="M980 110 L1005 24 L1070 24" />
          <rect x="1100" y="35" width="65" height="75" />
          <rect x="1175" y="20" width="55" height="90" />
          <rect x="1240" y="50" width="80" height="60" />
          <rect x="1335" y="38" width="70" height="72" />
        </svg>

        {/* Moving SUMA INTERNATIONAL Container Truck */}
        <div className="animate-truck absolute bottom-5 left-0 z-20 pointer-events-none">
          <svg width="215" height="68" viewBox="0 0 230 72" fill="none">
            {/* Trailer Container */}
            <rect
              x="6"
              y="10"
              width="146"
              height="44"
              rx="3"
              fill="#0B2545"
              stroke="#D99B26"
              strokeWidth="1.8"
            />
            {/* Gold Accent Stripe */}
            <rect x="6" y="44" width="146" height="6" fill="#D99B26" />
            {/* Container Vertical Ribs */}
            <line
              x1="26"
              y1="12"
              x2="26"
              y2="43"
              stroke="#1e3a8a"
              strokeWidth="1.5"
            />
            <line
              x1="132"
              y1="12"
              x2="132"
              y2="43"
              stroke="#1e3a8a"
              strokeWidth="1.5"
            />
            {/* Brand Text on Truck */}
            <text
              x="79"
              y="28"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10.5"
              fontWeight="800"
              letterSpacing="0.8"
            >
              SUMA
            </text>
            <text
              x="79"
              y="39"
              textAnchor="middle"
              fill="#D99B26"
              fontSize="8.5"
              fontWeight="700"
              letterSpacing="0.6"
            >
              INTERNATIONAL
            </text>

            {/* Truck Cabin */}
            <path
              d="M156 20 H188 L206 35 V54 H156 Z"
              fill="#ffffff"
              stroke="#0B2545"
              strokeWidth="1.5"
            />
            {/* Cabin Window */}
            <path d="M174 24 H186 L199 35 H174 Z" fill="#0B2545" />
            {/* Gold Bumper */}
            <rect
              x="196"
              y="46"
              width="12"
              height="7"
              rx="1.5"
              fill="#D99B26"
            />
            {/* Chassis */}
            <rect x="12" y="54" width="190" height="4" fill="#1e293b" />

            {/* Wheels */}
            <circle
              cx="34"
              cy="60"
              r="8"
              fill="#0f172a"
              stroke="#cbd5e1"
              strokeWidth="2"
            />
            <circle cx="34" cy="60" r="3" fill="#D99B26" />
            <circle
              cx="56"
              cy="60"
              r="8"
              fill="#0f172a"
              stroke="#cbd5e1"
              strokeWidth="2"
            />
            <circle cx="56" cy="60" r="3" fill="#D99B26" />
            <circle
              cx="132"
              cy="60"
              r="8"
              fill="#0f172a"
              stroke="#cbd5e1"
              strokeWidth="2"
            />
            <circle cx="132" cy="60" r="3" fill="#D99B26" />
            <circle
              cx="182"
              cy="60"
              r="8"
              fill="#0f172a"
              stroke="#cbd5e1"
              strokeWidth="2"
            />
            <circle cx="182" cy="60" r="3" fill="#D99B26" />
          </svg>
        </div>

        {/* Highway Asphalt Road & Dashed Lane Line */}
        <div className="absolute bottom-0 left-0 w-full h-6 bg-[#071324] border-t border-slate-500/40 flex items-center">
          <div className="w-full border-t-2 border-dashed border-white/60" />
        </div>
      </div>

      {/* Floating Right-Edge Vertical "Pickup Request" Tab (Exact Video Style) */}
      <Link
        to="/quote"
        className="fixed right-0 top-1/3 z-40 bg-[#D99B26] hover:bg-[#c2881d] text-[#0B2545] font-extrabold text-xs uppercase tracking-widest py-4 px-2.5 rounded-l-lg shadow-2xl border border-r-0 border-white/30 writing-vertical transition-all"
        title="Request Freight or Trade Pickup"
      >
        Pickup Request
      </Link>

      {/* Bottom-Right Floating WhatsApp & Scroll-to-Top Buttons (Exact Video Style) */}
      <div className="fixed right-4 bottom-6 z-40 flex flex-col items-center gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-105"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
        </a>

        <button
          type="button"
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-[#0B2545] hover:bg-[#133866] text-[#D99B26] border border-[#D99B26]/50 flex items-center justify-center shadow-xl transition-transform hover:scale-105 cursor-pointer"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
