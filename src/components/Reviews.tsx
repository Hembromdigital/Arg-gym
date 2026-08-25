import React from 'react';
import { Star, ShieldCheck, Quote, ThumbsUp, MessageSquare } from 'lucide-react';
import { REVIEWS } from '../data/gymData';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090d16] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-400 uppercase tracking-widest">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>5.0 ★ Google Rated (50+ Reviews)</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white heading-font tracking-tight">
            Real Stories, Real <span className="text-gradient-orange">Transformations</span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            See what members from Rehla and nearby areas say about the coaching, equipment, and supportive community at ARG FITNESS.
          </p>
        </div>

        {/* Google Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              id={`review-card-${rev.id}`}
              className="p-6 rounded-2xl bg-[#0d1322] border border-slate-800 hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between space-y-4 relative group"
            >
              <div className="space-y-3">
                {/* Header with Avatar and Rating */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white font-bold flex items-center justify-center text-xs shadow-md">
                      {rev.avatar}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white leading-tight">
                        {rev.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-emerald-400 inline" />
                        <span>Verified Member</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Tag */}
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-slate-800 text-[11px] font-medium text-orange-400 border border-slate-700">
                  {rev.tag}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{rev.review}"
                </p>
              </div>

              {/* Time ago */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
                <span>Google Review</span>
                <span>{rev.timeAgo}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Reputation Trust Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#0d1322] via-[#12192c] to-[#0d1322] border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto shadow-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Star className="w-6 h-6 fill-amber-400" />
            </div>
            <div>
              <p className="text-base font-bold text-white">5.0 Star Rated on Google</p>
              <p className="text-xs text-slate-300">Join 500+ satisfied fitness lovers in Rehla, Jharkhand.</p>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Behind+Sourabh+Restaurant+Opposite+SBI+Bank+Rehla+Jharkhand+822124"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-xs border border-amber-500/30 transition-all shrink-0 flex items-center gap-1.5"
          >
            <span>Read on Google Maps</span>
          </a>
        </div>

      </div>
    </section>
  );
};
