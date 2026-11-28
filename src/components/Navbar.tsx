import React, { useState } from 'react';
import { PageType } from '../types';
import { Phone, Shield, FileText, ShoppingBag, Menu, X, ArrowRight, Flame } from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenContactRFQ: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenContactRFQ
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: PageType; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageType) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 transition-all duration-200">
      {/* Top Industrial Trust & Emergency Strip */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-red-950 border-b border-red-900/30 text-xs text-slate-300 py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-red-400 font-medium">
              <Flame className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span className="hidden sm:inline">Direct Desk:</span>
              <a href="tel:+919099092709" className="text-white hover:underline font-mono font-semibold">+91 90990 92709</a>
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-300">
              Sales: <a href="tel:+918866800011" className="text-slate-200 hover:text-white font-mono">+91 88668 00011</a>
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="hidden lg:flex items-center gap-1 text-slate-300">
              <Shield className="w-3.5 h-3.5 text-amber-500" />
              <span>BIS / ISI / ISO 9001:2015 Certified Equipment</span>
            </span>
            <span className="text-slate-500 hidden sm:inline">·</span>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-amber-400 hover:text-amber-300 font-medium transition-colors cursor-pointer"
            >
              Factory Direct Dispatch
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar complying with Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          
          {/* Zone 1: Brand Wordmark / Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer shrink-0"
          >
            <div className="relative flex items-center">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 via-red-500 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-red-950/60 group-hover:scale-105 transition-transform shrink-0">
                <Flame className="w-6 h-6 fill-white text-white" />
              </div>
              <div className="ml-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-white font-heading">
                    SHIVAM
                  </span>
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-red-500 font-heading">
                    FIRE
                  </span>
                </div>
                <div className="text-[10px] tracking-wider uppercase text-slate-400 font-medium">
                  Safety Equipment & Systems
                </div>
              </div>
            </div>
          </button>

          {/* Zone 2: Navigation Links (single-line, clean hover underline) */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-2 whitespace-nowrap transition-colors cursor-pointer ${
                  currentPage === link.id
                    ? 'text-white font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
                {currentPage === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary Action & RFQ Cart */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Quote Cart / RFQ Drawer Trigger */}
            <button
              onClick={onOpenCart}
              title="View Inquiry Quote List"
              className="relative p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white transition-all cursor-pointer flex items-center gap-2"
            >
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <span className="hidden xl:inline text-xs font-medium">Inquiry List</span>
              {cartCount > 0 && (
                <span className="bg-red-600 text-white font-bold text-xs rounded-full px-1.5 py-0.2 min-w-[20px] text-center font-mono">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Primary Action Button */}
            <button
              onClick={onOpenContactRFQ}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 rounded-lg shadow-lg shadow-red-950/50 hover:shadow-red-600/20 transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 text-slate-400 hover:text-white focus:outline-none rounded-lg bg-slate-900 border border-slate-800"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium transition-colors text-left ${
                  currentPage === link.id
                    ? 'bg-red-950/60 text-red-400 border border-red-900/40'
                    : 'text-slate-200 hover:bg-slate-900'
                }`}
              >
                <span>{link.label}</span>
                {currentPage === link.id && <span className="w-2 h-2 rounded-full bg-red-500" />}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200"
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <span>View RFQ List</span>
              </div>
              <span className="bg-red-600 text-white font-mono text-xs px-2 py-0.5 rounded-full">
                {cartCount} Items
              </span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContactRFQ();
              }}
              className="w-full py-3 text-center text-sm font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-md transition-colors"
            >
              Get Instant Quotation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
