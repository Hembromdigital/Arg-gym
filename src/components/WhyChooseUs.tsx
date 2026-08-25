import React from 'react';
import { ShieldCheck, Award, Sparkles, Clock, CheckCircle2, Dumbbell, Users, HeartHandshake, Zap } from 'lucide-react';
import { HIGHLIGHTS } from '../data/gymData';

interface WhyChooseUsProps {
  onOpenTrialModal: (goal?: string) => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenTrialModal }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-orange-400" />;
      case 'Award':
        return <Award className="w-6 h-6 text-amber-400" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-yellow-400" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-orange-400" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-orange-400" />;
    }
  };

  const amenities = [
    { label: 'Imported Biomechanical Machinery', icon: Dumbbell },
    { label: 'Dedicated Floor Trainer Guidance', icon: Award },
    { label: 'Air Conditioned & Clean Workout Zones', icon: Sparkles },
    { label: 'Secure Lockers & Dressing Areas', icon: ShieldCheck },
    { label: 'High Energy Motivation & Sound System', icon: Zap },
    { label: 'Chilled RO Drinking Water', icon: Sparkles },
  ];

  return (
    <section id="why-us" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090d16] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-orange-400 uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" />
            <span>Why Choose ARG FITNESS</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white heading-font tracking-tight">
            Built For Serious <span className="text-gradient-orange">Fitness Results</span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            We’ve created an elite training facility in Rehla designed to give you every edge in reaching your personal health, strength, and transformation goals.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              id={`highlight-card-${item.id}`}
              className="p-6 rounded-2xl bg-[#0d1322] border border-slate-800 hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between group hover:shadow-xl hover:shadow-orange-500/5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getIcon(item.icon)}
                  </div>
                  {item.stat && (
                    <div className="text-right">
                      <span className="text-lg font-black text-white heading-font font-mono text-gradient-orange">
                        {item.stat}
                      </span>
                      <p className="text-[10px] text-slate-500 uppercase">{item.statLabel}</p>
                    </div>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Split: Atmosphere Showcase & Amenities Checklist */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0d1322] to-[#11192e] border border-slate-800 p-8 lg:p-12 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">
                  Premium Facility Standards
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white heading-font">
                  Everything You Need Under One Roof
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  From complete novice to seasoned athlete, ARG FITNESS delivers the right atmosphere, world-class equipment, and constant support to keep you coming back every single day.
                </p>
              </div>

              {/* Amenities Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {amenities.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/80 border border-slate-800/80">
                    <item.icon className="w-4 h-4 text-orange-400 shrink-0" />
                    <span className="text-xs font-medium text-slate-200">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenTrialModal('Facility Tour')}
                  className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/20 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Experience The Gym - Book Free Pass</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-slate-800 h-44 shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80" 
                    alt="Strength training zone" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-slate-800 h-44 shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=600&q=80" 
                    alt="Cardio setup" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <div className="rounded-2xl overflow-hidden border border-slate-800 h-44 shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80" 
                    alt="Free weights section" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-orange-500/30 flex flex-col justify-center text-center space-y-1 h-44 shadow-xl">
                  <span className="text-3xl font-black text-amber-400 heading-font">5.0 ★</span>
                  <p className="text-xs font-bold text-white">Google Verified</p>
                  <p className="text-[11px] text-slate-400">Over 50+ local reviews in Rehla</p>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
