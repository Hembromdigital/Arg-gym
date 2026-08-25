import React from 'react';
import { Check, Sparkles, ArrowRight, ShieldCheck, Zap, Star } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { MembershipPlan } from '../types';

interface MembershipsProps {
  onOpenTrialModal: (planName?: string) => void;
}

export const Memberships: React.FC<MembershipsProps> = ({ onOpenTrialModal }) => {
  return (
    <section id="memberships" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090d16] relative border-t border-slate-900">
      {/* Background glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[300px] bg-amber-500/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-orange-600/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-orange-400 uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5" />
            <span>Transparent Pricing</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white heading-font tracking-tight">
            Flexible <span className="text-gradient-orange">Membership Plans</span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            No hidden admission fees. All plans include full gym access, floor trainer support, locker rooms, and sanitized workout zones.
          </p>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isPopular = plan.isPopular;

            return (
              <div
                key={plan.id}
                id={`plan-card-${plan.id}`}
                className={`rounded-3xl flex flex-col justify-between transition-all duration-300 relative ${
                  isPopular
                    ? 'bg-gradient-to-b from-[#121b2d] to-[#0c1220] border-2 border-orange-500 shadow-2xl shadow-orange-500/15 lg:-translate-y-3 glow-orange'
                    : 'bg-[#0d1322] border border-slate-800 hover:border-slate-700'
                } p-6 sm:p-8`}
              >
                {/* Most Popular Ribbon */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-black px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 uppercase tracking-wider">
                    <Star className="w-3.5 h-3.5 fill-white" />
                    <span>Most Popular Choice</span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-white heading-font">
                        {plan.name}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Duration: {plan.duration}
                      </p>
                    </div>

                    {plan.savings && (
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                        {plan.savings}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 min-h-[32px]">
                    {plan.tagline}
                  </p>

                  {/* Price Block */}
                  <div className="pt-2 pb-4 border-b border-slate-800/80 flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-black text-white heading-font">
                      {plan.price}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {plan.periodText}
                    </span>
                    {plan.originalPrice && (
                      <span className="text-sm text-slate-500 line-through font-mono ml-auto">
                        {plan.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      What's Included:
                    </p>
                    <ul className="space-y-2.5">
                      {plan.features.map((feat, idx) => (
                        <li 
                          key={idx} 
                          className={`flex items-start gap-2.5 text-xs ${
                            feat.included ? 'text-slate-200' : 'text-slate-500 line-through'
                          }`}
                        >
                          <div className={`p-0.5 rounded-full mt-0.5 shrink-0 ${
                            feat.included 
                              ? feat.highlight 
                                ? 'bg-orange-500 text-black font-bold' 
                                : 'bg-orange-500/20 text-orange-400' 
                              : 'bg-slate-800 text-slate-600'
                          }`}>
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span className={feat.highlight ? 'font-bold text-orange-400' : ''}>
                            {feat.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="pt-8 mt-6 border-t border-slate-800/60">
                  <button
                    id={`plan-select-btn-${plan.id}`}
                    onClick={() => onOpenTrialModal(`Plan: ${plan.name} (${plan.price})`)}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isPopular
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-xl shadow-orange-500/30'
                        : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-center text-slate-500 mt-2">
                    Free 1-Day Trial Pass available before payment
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Trust Note */}
        <div className="mt-12 p-4 sm:p-6 rounded-2xl bg-[#0d1322] border border-slate-800 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">100% Satisfaction & Safety Guarantee</p>
              <p className="text-xs text-slate-400">Zero pressure policy. Try the gym for free first.</p>
            </div>
          </div>
          <button
            onClick={() => onOpenTrialModal('General Membership Query')}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-all shrink-0 cursor-pointer"
          >
            Claim 1-Day Free Trial
          </button>
        </div>

      </div>
    </section>
  );
};
