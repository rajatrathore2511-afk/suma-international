import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroDock from './components/HeroDock';
import AboutSection from './components/AboutSection';
import ServicesCarousel from './components/ServicesCarousel';
import StrengthsCompliance from './components/StrengthsCompliance';
import QuoteForm from './components/QuoteForm';
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';
import AdminDashboard from './pages/AdminDashboard';
import { SERVICES_DATA, COMPANY_INFO } from './data/companyData';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const MainLayout = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-white">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

const HomePage = ({ onQuickSubmit }) => (
  <MainLayout>
    <HeroDock onQuickSubmit={onQuickSubmit} />

    {/* Executive Snapshot Strip */}
    <section className="py-16 bg-hex-pattern border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D99B26]">
              Welcome to {COMPANY_INFO.legalName}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2545] leading-tight">
              End-to-End International Trade, Logistics & Supply Chain Management
            </h2>
            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              We assist exporters, importers, manufacturers, and global buyers with India sourcing, multimodal air/sea/road logistics, third-country shipments, project cargo, and discrepancy-free Letter of Credit (LC) execution under FEMA & DGFT regulations.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#133866] text-white text-sm font-semibold px-6 py-3 rounded shadow-sm transition-all"
              >
                <span>More About Us</span>
                <ArrowRight className="w-4 h-4 text-[#D99B26]" />
              </Link>
              <Link
                to="/why-us"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#0B2545] border border-slate-300 text-sm font-semibold px-6 py-3 rounded transition-all"
              >
                <span>Why Choose Suma International</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0B2545] text-white p-8 rounded-2xl border-b-4 border-[#D99B26] shadow-lg">
            <div className="flex items-center gap-2.5 text-[#D99B26] text-xs font-bold uppercase tracking-wider mb-4">
              <ShieldCheck className="w-5 h-5" />
              <span>Trade & Banking Compliance Desk</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <div className="text-lg font-extrabold text-[#D99B26]">FEMA & RBI</div>
                <p className="text-xs text-slate-300 mt-1">Inward & Outward FOREX Remittances</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <div className="text-lg font-extrabold text-[#D99B26]">UCP 600 LC</div>
                <p className="text-xs text-slate-300 mt-1">LC Scrutiny & 3rd-Party Negotiation</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <div className="text-lg font-extrabold text-[#D99B26]">DGFT & FTA</div>
                <p className="text-xs text-slate-300 mt-1">Duty Savings & Export Incentives</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <div className="text-lg font-extrabold text-[#D99B26]">Cross-Trade</div>
                <p className="text-xs text-slate-300 mt-1">Third-Country Cargo & Switch B/L</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Featured 3 Core Services Preview */}
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D99B26]">
              Our Expertise
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
              Featured Global Trade Services
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B2545] hover:text-[#D99B26]"
          >
            <span>View All 7 Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {SERVICES_DATA.slice(0, 3).map((srv) => (
            <div
              key={srv.id}
              className="rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
            >
              <img src={srv.image} alt={srv.title} className="h-44 w-full object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase text-[#D99B26]">{srv.badge}</span>
                <h3 className="mt-1 text-lg font-extrabold text-[#0B2545]">{srv.title}</h3>
                <p className="mt-2 text-sm text-slate-600 flex-1">{srv.shortDesc}</p>
                <Link
                  to="/services"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase text-[#0B2545] hover:text-[#D99B26]"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </MainLayout>
);

function App() {
  const [prefillData, setPrefillData] = useState(null);

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage onQuickSubmit={(data) => setPrefillData(data)} />} />
        <Route
          path="/about"
          element={
            <MainLayout>
              <AboutSection />
            </MainLayout>
          }
        />
        <Route
          path="/services"
          element={
            <MainLayout>
              <ServicesCarousel onSelectServiceForQuote={(data) => setPrefillData(data)} />
            </MainLayout>
          }
        />
        <Route
          path="/why-us"
          element={
            <MainLayout>
              <StrengthsCompliance />
            </MainLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <MainLayout>
              <ContactPage />
            </MainLayout>
          }
        />
        <Route
          path="/quote"
          element={
            <MainLayout>
              <QuoteForm prefillData={prefillData} />
            </MainLayout>
          }
        />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;