import React from 'react';
import { Globe, ShieldCheck, TrendingDown, FileCheck2, ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, COMPANY_INFO } from '../data/companyData';

const iconMap = {
  Globe: Globe,
  ShieldCheck: ShieldCheck,
  TrendingDown: TrendingDown,
  FileCheck2: FileCheck2,
};

const AboutSection = () => {
  return (
    <section id="about" className="bg-hex-pattern py-20 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Corporate Overview */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D99B26] mb-3">
              <span className="w-8 h-0.5 bg-[#D99B26]" />
              <span>About {COMPANY_INFO.shortName}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] leading-tight">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="mt-6 space-y-4 text-slate-600 text-base leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#133866] text-white text-sm font-semibold px-6 py-3 rounded shadow-sm transition-all"
              >
                <span>Explore Our 7 Core Services</span>
                <ArrowRight className="w-4 h-4 text-[#D99B26]" />
              </a>
              <div className="text-xs text-slate-500 font-medium">
                Headquartered in <strong className="text-slate-800">Faridabad, India</strong> • Serving Exporters & Importers Globally
              </div>
            </div>
          </div>

          {/* Right Column: 4 Core Pillars Grid */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
            {ABOUT_CONTENT.pillars.map((pillar) => {
              const IconComponent = iconMap[pillar.iconName] || Globe;
              return (
                <div
                  key={pillar.title}
                  className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-[#D99B26]/60 transition-all group"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#0B2545]/5 group-hover:bg-[#0B2545] flex items-center justify-center transition-colors mb-4">
                    <IconComponent className="w-6 h-6 text-[#0B2545] group-hover:text-[#D99B26] transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B2545] uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;