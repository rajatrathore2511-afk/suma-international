import React from 'react';
import { ShieldCheck, CheckCircle2, Target, Eye, Handshake, Award } from 'lucide-react';
import { WHY_CHOOSE_POINTS, CORPORATE_STATEMENTS, COMPANY_INFO } from '../data/companyData';

const StrengthsCompliance = () => {
  const complianceBadges = [
    { code: 'FEMA & RBI', label: 'FOREX & Remittance Compliance' },
    { code: 'UCP 600 LC', label: 'Discrepancy-Free LC Handling' },
    { code: 'DGFT & FTA', label: 'Duty Savings & Export Incentives' },
    { code: 'CUSTOMS & WTO', label: 'HSN & Cross-Border Clearance' },
  ];

  return (
    <>
      {/* Bold Royal Navy Compliance & Strengths Banner (Om Logistics Signature Band) */}
      <section className="bg-[#0B2545] text-white py-16 border-y-4 border-[#D99B26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D99B26]">
              Regulatory & Operational Strengths
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
              Built on Statutory Compliance, Trade Finance Precision & Global Reach
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {complianceBadges.map((item) => (
              <div
                key={item.code}
                className="bg-white/5 border border-white/15 rounded-xl p-6 text-center hover:border-[#D99B26] transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-black text-[#D99B26] tracking-wide">
                  {item.code}
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-200 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Suma International Section */}
      <section id="why-us" className="py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D99B26] mb-2">
              <Award className="w-4 h-4" />
              <span>Why Global Businesses Trust Us</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545]">
              Why Choose {COMPANY_INFO.shortName}?
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Combining deep regulatory knowledge with competitive carrier and supplier negotiations to protect your margins on every shipment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-8 gap-y-3.5 bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-sm">
            {WHY_CHOOSE_POINTS.map((point, index) => (
              <div
                key={index}
                className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-none"
              >
                <CheckCircle2 className="w-5 h-5 text-[#D99B26] shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision & Commitment 3-Column Section */}
      <section id="mission" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D99B26]">
              Corporate Governance & Philosophy
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0B2545]">
              Our Mission, Vision & Commitment
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="bg-slate-50 rounded-xl p-8 border-t-4 border-[#0B2545] shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#0B2545] text-[#D99B26] flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0B2545] uppercase tracking-wide">
                Our Mission
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {CORPORATE_STATEMENTS.mission}
              </p>
            </div>

            {/* Vision */}
            <div className="bg-slate-50 rounded-xl p-8 border-t-4 border-[#D99B26] shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#0B2545] text-[#D99B26] flex items-center justify-center mb-5">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0B2545] uppercase tracking-wide">
                Our Vision
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {CORPORATE_STATEMENTS.vision}
              </p>
            </div>

            {/* Commitment */}
            <div className="bg-slate-50 rounded-xl p-8 border-t-4 border-[#0B2545] shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#0B2545] text-[#D99B26] flex items-center justify-center mb-5">
                <Handshake className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0B2545] uppercase tracking-wide">
                Our Commitment
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {CORPORATE_STATEMENTS.commitment}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StrengthsCompliance;