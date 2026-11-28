import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, X, Briefcase } from 'lucide-react';
import { SERVICES_DATA } from '../data/companyData';

const ServicesCarousel = ({ onSelectServiceForQuote }) => {
  const [selectedService, setSelectedService] = useState(null);
  const navigate = useNavigate();

  const handleEnquireService = (serviceTitle) => {
    setSelectedService(null);
    onSelectServiceForQuote({
      serviceCategory: serviceTitle,
      shipmentRoute: '',
    });
    navigate('/quote');
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D99B26] mb-2">
              <span className="w-8 h-0.5 bg-[#D99B26]" />
              <span>What We Offer</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545]">
              Global Trade & Supply Chain Solutions
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Tailored international logistics, sourcing, third-country trade, and LC banking compliance designed to reduce landed costs and transit delays.
          </p>
        </div>

        {/* 7 Core Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col group"
            >
              <div className="relative h-48 overflow-hidden bg-[#0B2545]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <span className="absolute top-3 left-3 bg-[#0B2545]/90 text-[#D99B26] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded">
                  {service.badge}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-extrabold text-[#0B2545] group-hover:text-[#133866] leading-snug">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {service.shortDesc}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B2545] hover:text-[#D99B26] transition-colors cursor-pointer"
                  >
                    <span>Read Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleEnquireService(service.title)}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0B2545] underline cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Service Scope Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="relative h-52 bg-[#0B2545]">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover opacity-45"
              />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-slate-900 p-2 rounded-full shadow cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <span className="inline-block bg-[#D99B26] text-[#0B2545] text-xs font-extrabold uppercase px-2.5 py-0.5 rounded mb-2">
                  {selectedService.badge}
                </span>
                <h3 className="text-2xl font-extrabold text-white">{selectedService.title}</h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {selectedService.fullDesc}
              </p>

              <h4 className="mt-6 text-xs font-bold uppercase tracking-wider text-[#0B2545] flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#D99B26]" />
                <span>Key Operational Deliverables</span>
              </h4>

              <ul className="mt-3 space-y-2.5">
                {selectedService.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleEnquireService(selectedService.title)}
                  className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#133866] text-white text-sm font-semibold px-6 py-2.5 rounded-lg shadow cursor-pointer"
                >
                  <span>Request Consultation for This Service</span>
                  <ArrowRight className="w-4 h-4 text-[#D99B26]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ServicesCarousel;