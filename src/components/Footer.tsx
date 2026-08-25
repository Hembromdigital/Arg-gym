import React from 'react';
import { Dumbbell, Instagram, MapPin, Clock, Phone, Heart, Star, Sparkles, ArrowUp } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05080f] border-t border-slate-800/80 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/20 text-black">
                <Dumbbell className="w-5 h-5 -rotate-45" />
              </div>
              <div>
                <span className="text-xl font-black text-white heading-font tracking-tight">
                  ARG <span className="text-gradient-orange">FITNESS</span>
                </span>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
                  Rehla, Jharkhand
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Rehla’s premier fitness center for dedicated muscle building, fat loss, and strength training. Equipped with world-class machinery and certified personal trainers.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={GYM_INFO.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-pink-500/50 flex items-center justify-center text-slate-300 hover:text-pink-400 transition-colors"
                aria-label="Instagram profile"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={GYM_INFO.location.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-orange-500/50 flex items-center justify-center text-slate-300 hover:text-orange-400 transition-colors"
                aria-label="Google Maps"
              >
                <MapPin className="w-4 h-4" />
              </a>

              <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-amber-400 font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>5.0 Google Rated</span>
              </div>
            </div>
          </div>

          {/* Col 2: Programs Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider heading-font">
              Workout Programs
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#programs" className="hover:text-orange-400 transition-colors">Strength & Muscle</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-orange-400 transition-colors">Fat Loss & HIIT Cardio</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-orange-400 transition-colors">1-on-1 Personal Training</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-orange-400 transition-colors">Functional & Core Fitness</a>
              </li>
              <li>
                <a href="#bmi-calculator" className="hover:text-orange-400 transition-colors">BMI Health Calculator</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider heading-font">
              Gym Info
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-orange-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#memberships" className="hover:text-orange-400 transition-colors">Membership Plans</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-orange-400 transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-orange-400 transition-colors">Member Reviews</a>
              </li>
              <li>
                <a href="#location" className="hover:text-orange-400 transition-colors">Location & Timings</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Location & Operating Timings */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider heading-font">
              Location & Hours
            </h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span>Behind Sourabh Restaurant, Opposite to SBI Bank, Rehla, Jharkhand 822124</span>
              </p>
              <p className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Mon-Sat: 5:00 AM – 9:00 PM</span>
              </p>
              <p className="flex items-center gap-2 text-slate-400 pl-6">
                <span>Sunday: 4:00 PM – 8:00 PM</span>
              </p>
              <p className="flex items-center gap-2 text-slate-300 pt-1">
                <Instagram className="w-4 h-4 text-pink-400 shrink-0" />
                <a href={GYM_INFO.contact.instagramUrl} target="_blank" rel="noreferrer" className="hover:underline text-pink-300">
                  @arg4fitness on Instagram
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright ribbon */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} ARG FITNESS. All Rights Reserved. Rehla, Jharkhand.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Built for fitness excellence in Jharkhand
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
