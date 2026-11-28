import React from 'react';
import { Link } from 'react-router-dom';
import { Ship, Plane, Truck, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const HeroDock = () => {
  return (
    <section className="relative bg-white">
      {/* Full-Bleed Logistics Hero Banner */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center bg-[#0B2545] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1920&q=85"
          alt="Global Container Ship & Supply Chain Operations"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545] via-[#0B2545]/90 to-[#0B2545]/55" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#D99B26]/40 text-[#D99B26] text-xs font-bold tracking-wider uppercase mb-6">
              <span>{COMPANY_INFO.legalName}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white tracking-tight leading-[1.12] uppercase">
              {COMPANY_INFO.heroHeadline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {COMPANY_INFO.heroSubheadline}
            </p>

            {/* Clean Primary & Secondary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 bg-[#D99B26] hover:bg-[#c2881d] text-[#0B2545] font-extrabold text-sm px-7 py-3.5 rounded-lg shadow-lg transition-all"
              >
                <span>Request Freight / Trade Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-sm px-7 py-3.5 rounded-lg transition-all"
              >
                <span>Explore 7 Core Services</span>
              </Link>
            </div>

            {/* Multimodal Icons Strip */}
            <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-6 text-xs sm:text-sm font-semibold text-white/90">
              <div className="flex items-center gap-2">
                <Ship className="w-5 h-5 text-[#D99B26]" />
                <span>Sea Freight (FCL/LCL)</span>
              </div>
              <div className="flex items-center gap-2">
                <Plane className="w-5 h-5 text-[#D99B26]" />
                <span>Air Cargo Express</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#D99B26]" />
                <span>Project & Road Logistics</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Corporate Trust & Compliance Bar */}
      <div className="bg-[#081b33] text-white border-t border-[#D99B26]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="inline-flex items-center gap-2 font-bold text-[#D99B26] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Service • Trust • Competence • Regulatory Compliance</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Direct Consultation Desk: Faridabad, NCR (Pan-India & Global Operations)
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroDock;