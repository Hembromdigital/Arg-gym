import React from 'react';
import { Star, ShieldCheck, ArrowRight, Play, Sparkles, MapPin, Clock, Flame, Dumbbell, Award } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface HeroProps {
  onOpenTrialModal: (goal?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTrialModal }) => {
  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#090d16]"
    >
      {/* Background Decorative Radial Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[450px] bg-orange-600/15 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-amber-500/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute top-20 right-10 w-80 h-80 bg-orange-500/10 blur-[110px] pointer-events-none rounded-full" />

      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Google Rating Reputation Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-orange-500/30 text-xs sm:text-sm text-slate-200 shadow-lg shadow-orange-500/5">
              <div className="flex text-amber-400 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-semibold text-white">5.0 ★ Rating</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">50+ Verified Google Reviews</span>
              <span className="hidden sm:inline text-orange-400 font-medium">| Rehla</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black tracking-tight text-white heading-font leading-[1.08]">
              Transform Your Body at <br className="hidden sm:inline" />
              <span className="text-gradient-orange drop-shadow-sm">ARG FITNESS</span>
            </h1>

            {/* Motivational Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Rehla’s premier fitness destination for guaranteed fat loss, muscle building, and peak strength. Train with biomechanically advanced machines and certified coaches.
            </p>

            {/* Quick Feature Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/70 border border-slate-700/80">
                <Flame className="w-4 h-4 text-orange-400" />
                Fat Loss & Cardio HIIT
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/70 border border-slate-700/80">
                <Dumbbell className="w-4 h-4 text-amber-400" />
                Heavy Strength & Hypertrophy
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/70 border border-slate-700/80">
                <Award className="w-4 h-4 text-orange-400" />
                1-on-1 Certified Trainers
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                id="hero-trial-cta-btn"
                onClick={() => onOpenTrialModal()}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer glow-orange"
              >
                <Sparkles className="w-5 h-5 text-amber-200" />
                <span>Book Free Trial Pass</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                id="hero-programs-btn"
                href="#programs"
                className="w-full sm:w-auto px-7 py-4 rounded-xl text-base font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-orange-500/40 hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>Explore Programs</span>
              </a>
            </div>

            {/* Location & Hours Micro-bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-6 text-xs text-slate-400 border-t border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Behind Sourabh Restaurant, Opp. SBI Bank, Rehla</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Open 5:00 AM – 9:00 PM</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Card with Dynamic Gym Image & Overlay Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow frame */}
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl blur-md opacity-30 group-hover:opacity-60 transition duration-500" />
              
              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80" 
                  alt="ARG FITNESS Gym Floor" 
                  className="w-full h-[420px] sm:h-[480px] object-cover object-center"
                  loading="eager"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/30 to-transparent" />

                {/* Floating Badge 1: 5.0 Star Google Rating */}
                <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md border border-amber-500/40 p-3 rounded-xl shadow-xl flex items-center gap-3 animate-in fade-in duration-500">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                    <Star className="w-5 h-5 fill-amber-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="text-white font-black text-sm">5.0 / 5.0</span>
                      <span className="text-amber-400 text-xs">★★★★★</span>
                    </div>
                    <p className="text-[11px] text-slate-300">50+ Google Reviews</p>
                  </div>
                </div>

                {/* Floating Badge 2: Open Early & Late */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md border border-slate-800 p-4 rounded-xl shadow-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-orange-400 uppercase tracking-wider">Gym Timings</p>
                    <p className="text-sm font-bold text-white">Mon–Sat: 5 AM – 9 PM</p>
                    <p className="text-xs text-slate-400">Sunday: 4 PM – 8 PM</p>
                  </div>
                  <button
                    onClick={() => onOpenTrialModal()}
                    className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold shadow-md hover:scale-105 transition-all cursor-pointer"
                  >
                    Claim Pass
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Bottom Statistics Ribbon */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {GYM_INFO.stats.map((stat, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-[#0d1322]/80 border border-slate-800/90 hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden group"
            >
              <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-orange-500/40 to-transparent group-hover:via-orange-500 transition-all duration-300" />
              <p className="text-2xl sm:text-3xl font-black text-white heading-font text-gradient-orange">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-200 mt-1">
                {stat.label}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
