import React from 'react';
import { Sparkles, MapPin, Instagram, Phone, MessageSquare } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface FloatingCTAProps {
  onOpenTrialModal: () => void;
}

export const FloatingCTA: React.FC<FloatingCTAProps> = ({ onOpenTrialModal }) => {
  return (
    <div className="fixed bottom-3 inset-x-3 z-40 sm:hidden">
      <div className="bg-[#0d1322]/95 backdrop-blur-md border border-orange-500/40 rounded-2xl p-2 shadow-2xl flex items-center justify-between gap-2 glow-orange">
        
        <a
          href={GYM_INFO.location.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-orange-400 flex items-center justify-center shrink-0"
          title="Google Maps Location"
        >
          <MapPin className="w-4 h-4" />
        </a>

        <a
          href={GYM_INFO.contact.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-pink-400 flex items-center justify-center shrink-0"
          title="Instagram @arg4fitness"
        >
          <Instagram className="w-4 h-4" />
        </a>

        <button
          onClick={onOpenTrialModal}
          className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Book Free Pass</span>
        </button>

      </div>
    </div>
  );
};
