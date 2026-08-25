import React, { useState, useEffect } from 'react';
import { Dumbbell, Menu, X, Phone, MapPin, Instagram, Sparkles, Clock, ArrowRight } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface NavbarProps {
  onOpenTrialModal: (goal?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTrialModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Programs', href: '#programs' },
    { name: 'BMI Calculator', href: '#bmi-calculator' },
    { name: 'Plans', href: '#memberships' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header id="main-header" className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top micro announcement bar */}
      <div id="top-announcement-bar" className="bg-[#0f172a] border-b border-orange-500/20 text-xs py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-slate-300">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-orange-400 font-medium">
              <Clock className="w-3.5 h-3.5 text-orange-400" />
              <span>Mon-Sat: 5:00 AM – 9:00 PM | Sun: 4:00 PM – 8:00 PM</span>
            </span>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-1 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              <span>Behind Sourabh Restaurant, Opp. SBI Bank, Rehla</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={GYM_INFO.contact.instagramUrl} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1 text-slate-400 hover:text-orange-400 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-500" />
              <span>@arg4fitness</span>
            </a>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 font-semibold border border-amber-500/30">
              ★ 5.0 Google Rated
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        id="main-nav" 
        className={`px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#090d16]/95 backdrop-blur-md py-3 shadow-xl shadow-black/50 border-b border-slate-800/80' 
            : 'bg-gradient-to-b from-[#090d16]/90 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a 
            id="brand-logo" 
            href="#home" 
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-105 transition-transform duration-200">
              <Dumbbell className="w-5 h-5 text-black transform -rotate-45" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white heading-font">
                  ARG <span className="text-gradient-orange font-black">FITNESS</span>
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
                Rehla, Jharkhand
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-orange-400 transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-orange-500 after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="nav-free-trial-btn"
              onClick={() => onOpenTrialModal()}
              className="px-4 py-2 text-xs font-semibold rounded-lg text-orange-400 bg-orange-500/10 border border-orange-500/30 hover:bg-orange-500/20 hover:border-orange-500/60 transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Free Trial Pass</span>
            </button>

            <a
              id="nav-join-now-btn"
              href="#memberships"
              className="px-5 py-2 text-xs uppercase tracking-wider font-bold rounded-lg text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-md shadow-orange-500/20 hover:shadow-orange-500/40 transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Join Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-trial-cta"
              onClick={() => onOpenTrialModal()}
              className="px-3 py-1.5 text-xs font-bold rounded-md text-orange-400 bg-orange-500/10 border border-orange-500/30 sm:hidden"
            >
              Free Pass
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800/80 text-slate-200 hover:text-white hover:bg-slate-700/80 border border-slate-700 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-orange-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div 
            id="mobile-dropdown-menu" 
            className="lg:hidden mt-3 pt-4 pb-6 px-4 bg-[#0d1322] rounded-2xl border border-slate-800 shadow-2xl space-y-3 animate-in fade-in slide-in-from-top-4 duration-200"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800/80 hover:text-orange-400 transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-col gap-2.5">
              <button
                id="mobile-menu-trial-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTrialModal();
                }}
                className="w-full py-3 text-sm font-bold text-center rounded-xl text-orange-400 bg-orange-500/10 border border-orange-500/30 hover:bg-orange-500/20 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book 1-Day Free Trial Pass</span>
              </button>

              <a
                id="mobile-menu-join-btn"
                href="#memberships"
                onClick={handleLinkClick}
                className="w-full py-3 text-sm font-bold text-center rounded-xl text-white bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
              >
                <span>View Membership Plans</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="flex items-center justify-center gap-4 pt-2 text-xs text-slate-400">
                <a 
                  href={GYM_INFO.contact.instagramUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-1 text-slate-300 hover:text-pink-400"
                >
                  <Instagram className="w-4 h-4 text-pink-500" />
                  <span>@arg4fitness</span>
                </a>
                <span>•</span>
                <a href="#location" onClick={handleLinkClick} className="flex items-center gap-1 text-slate-300">
                  <MapPin className="w-4 h-4 text-orange-400" />
                  <span>Rehla, JH</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
