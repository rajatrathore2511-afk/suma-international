import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, Mail, ShieldCheck, Menu, X, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Core Services', to: '/services' },
    { label: 'Why Choose Us', to: '/why-us' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Top Corporate Utility Bar */}
      <div className="bg-[#0B2545] text-white text-xs py-2 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-5">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-[#D99B26] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#D99B26]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#D99B26] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#D99B26]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D99B26]" />
              <span>FEMA • DGFT • CUSTOMS • UCP 600 LC COMPLIANCE</span>
            </span>
            <Link
              to="/admin"
              className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded bg-white/10 hover:bg-[#D99B26] hover:text-[#0B2545] font-semibold transition-colors"
            >
              Trade Desk Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={COMPANY_INFO.logoPath}
              alt={COMPANY_INFO.legalName}
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Multi-Page Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-semibold relative py-1 transition-colors ${
                    isActive
                      ? 'text-[#0B2545] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#D99B26]'
                      : 'text-slate-600 hover:text-[#0B2545]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Primary CTA Button -> Goes to /quote */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#133866] text-white text-sm font-semibold px-5 py-2.5 rounded shadow-sm transition-all border-b-2 border-[#D99B26]"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="w-4 h-4 text-[#D99B26]" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-[#0B2545] hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-5 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-2.5 px-3 text-sm font-semibold rounded ${
                  isActive
                    ? 'bg-[#0B2545]/5 text-[#0B2545] border-l-4 border-[#D99B26]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-2">
            <Link
              to="/quote"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center bg-[#0B2545] text-white text-sm font-semibold py-2.5 rounded"
            >
              Get Freight / Trade Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;