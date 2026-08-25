import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Dumbbell, MapPin, Clock, MessageSquare, Download, Share2, Star } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialGoal?: string;
}

export const TrialModal: React.FC<TrialModalProps> = ({ isOpen, onClose, initialGoal }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState(initialGoal || 'Fat Loss & HIIT Cardio');
  const [isGenerated, setIsGenerated] = useState(false);
  const [ticketId, setTicketId] = useState('');

  if (!isOpen) return null;

  const handleGeneratePass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const randomId = 'ARG-' + Math.floor(100000 + Math.random() * 900000);
    setTicketId(randomId);
    setIsGenerated(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi ARG FITNESS! I have generated my Free Trial Pass (${ticketId}).\n\nName: ${name}\nPhone: ${phone}\nGoal: ${goal}\nGym: Behind Sourabh Restaurant, Opp. SBI Bank, Rehla.`
    );
    window.open(`https://wa.me/${GYM_INFO.contact.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#0d1322] border border-orange-500/40 max-w-lg w-full rounded-3xl p-6 sm:p-8 relative shadow-2xl space-y-6 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isGenerated ? (
          <div className="space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-orange-400 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Instant Digital Pass</span>
              </div>
              <h3 className="text-2xl font-black text-white heading-font">
                Get Your 1-Day Free Gym Pass
              </h3>
              <p className="text-xs text-slate-300">
                Experience ARG FITNESS in Rehla with zero commitment. Full floor access included.
              </p>
            </div>

            <form onSubmit={handleGeneratePass} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Full Name <span className="text-orange-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Mobile / WhatsApp Number <span className="text-orange-400">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 text-xs font-mono">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Fitness Focus / Plan
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
                >
                  <option value="Fat Loss & HIIT Cardio">Fat Loss & HIIT Cardio</option>
                  <option value="Strength & Muscle Building">Strength & Muscle Building</option>
                  <option value="1-on-1 Personal Training">1-on-1 Dedicated Coaching</option>
                  <option value="Functional & Core Fitness">Functional Stamina & Mobility</option>
                  <option value="General Fitness & Lifestyle">General Fitness</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-xl shadow-orange-500/25 text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer glow-orange mt-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Free Trial Pass Now</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-5 animate-in fade-in zoom-in-95 duration-300">
            
            {/* Digital Pass Ticket Card */}
            <div className="relative rounded-3xl bg-gradient-to-b from-[#18233c] to-[#0d1322] border-2 border-orange-500 p-6 shadow-2xl text-white space-y-4 overflow-hidden glow-orange">
              
              <div className="flex items-center justify-between border-b border-slate-700/80 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-black font-black">
                    <Dumbbell className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm tracking-tight heading-font">ARG FITNESS</h4>
                    <p className="text-[10px] text-orange-400 font-mono">REHLA, JHARKHAND</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">PASS CODE</span>
                  <p className="text-sm font-black text-amber-400 font-mono">{ticketId}</p>
                </div>
              </div>

              <div className="space-y-2 py-1">
                <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-bold border border-emerald-500/30">
                  ✓ 1-DAY ALL ACCESS GUEST PASS
                </div>
                <h3 className="text-xl font-bold text-white capitalize">
                  {name}
                </h3>
                <p className="text-xs text-slate-300">
                  Goal: <span className="text-orange-400 font-semibold">{goal}</span>
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] space-y-1 text-slate-300">
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span>Behind Sourabh Restaurant, Opp. SBI Bank, Rehla</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Mon-Sat: 5 AM – 9 PM | Sun: 4 PM – 8 PM</span>
                </p>
              </div>

              {/* Verified Ribbon */}
              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-800">
                <span>Valid for 48 Hours upon generation</span>
                <span className="text-amber-400 font-bold">★ 5.0 Google Rated</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={handleWhatsApp}
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm Pass On WhatsApp</span>
              </button>

              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl text-xs text-slate-400 hover:text-white"
              >
                Close & Return to Website
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
