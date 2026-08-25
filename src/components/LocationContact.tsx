import React, { useState } from 'react';
import { MapPin, Clock, Instagram, Phone, Send, CheckCircle2, MessageSquare, ExternalLink, Sparkles, Navigation } from 'lucide-react';
import { GYM_INFO, FAQS } from '../data/gymData';

interface LocationContactProps {
  initialGoal?: string;
  onSuccessSubmit?: (details: { name: string; phone: string; goal: string }) => void;
}

export const LocationContact: React.FC<LocationContactProps> = ({ initialGoal, onSuccessSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: initialGoal || 'Fat Loss & HIIT Cardio',
    timing: 'Morning (5:00 AM – 9:00 AM)',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      if (onSuccessSubmit) {
        onSuccessSubmit(formData);
      }
    }, 600);
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `Hello ARG FITNESS, I would like to inquire about a gym membership.\n\nName: ${formData.name || 'Member'}\nPhone: ${formData.phone}\nGoal: ${formData.goal}\nPreferred Timing: ${formData.timing}`
    );
    window.open(`https://wa.me/${GYM_INFO.contact.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <section id="location" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090d16] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-orange-400 uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5" />
            <span>Visit Us In Rehla</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white heading-font tracking-tight">
            Location, Hours & <span className="text-gradient-orange">Direct Inquiry</span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Conveniently located in the heart of Rehla, behind Sourabh Restaurant & opposite SBI Bank. Drop by anytime during open hours or send your inquiry below.
          </p>
        </div>

        {/* Main Grid: Left Location & Hours / Right Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Location, Hours, Social & Map Info */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Address Card */}
            <div className="p-6 rounded-3xl bg-[#0d1322] border border-slate-800 space-y-4 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                    Full Gym Address
                  </span>
                  <h3 className="text-lg font-black text-white heading-font">
                    ARG FITNESS
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-medium">
                    Behind Sourabh Restaurant, Opposite to SBI Bank, Rehla, Jharkhand 822124
                  </p>
                  <p className="text-xs text-slate-500 pt-1">
                    Landmark: Opp. State Bank of India (SBI) Branch
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3 border-t border-slate-800/80">
                <a
                  href={GYM_INFO.location.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions on Google Maps</span>
                </a>

                <a
                  href={GYM_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-pink-400 hover:text-pink-300 text-xs font-bold border border-pink-500/30 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Follow @arg4fitness</span>
                </a>
              </div>
            </div>

            {/* Operating Hours Breakdown Card */}
            <div className="p-6 rounded-3xl bg-[#0d1322] border border-slate-800 space-y-4 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="space-y-1 w-full">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    Opening Hours Schedule
                  </span>
                  <h3 className="text-lg font-black text-white heading-font">
                    Workout Timings
                  </h3>
                  
                  <div className="space-y-2.5 pt-2">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-white">Monday to Saturday</p>
                        <p className="text-[11px] text-slate-400">Continuous Day Shifts</p>
                      </div>
                      <span className="text-xs font-bold text-orange-400 font-mono">
                        5:00 AM – 9:00 PM
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-white">Sunday (Special Batch)</p>
                        <p className="text-[11px] text-slate-400">Evening Training Session</p>
                      </div>
                      <span className="text-xs font-bold text-amber-400 font-mono">
                        4:00 PM – 8:00 PM
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Instagram Spotlight Banner */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-pink-950/40 via-[#0d1322] to-orange-950/40 border border-pink-500/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Official Instagram Channel</p>
                  <p className="text-[11px] text-pink-300 font-mono">@arg4fitness</p>
                </div>
              </div>
              <a
                href={GYM_INFO.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-lg bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold flex items-center gap-1 shadow-md transition-all"
              >
                <span>Visit Profile</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

          {/* Right Column: Quick Inquiry & Lead Generation Form */}
          <div className="lg:col-span-6 bg-[#0d1322] border border-orange-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            
            <div className="mb-6 space-y-1">
              <div className="inline-flex items-center gap-1 text-xs font-bold text-orange-400 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Quick Inquiry Form</span>
              </div>
              <h3 className="text-2xl font-black text-white heading-font">
                Book Your 1-Day Free Trial Pass
              </h3>
              <p className="text-xs text-slate-400">
                Fill in your details to reserve your free trial pass and consult with our coaches.
              </p>
            </div>

            {submitted ? (
              <div className="py-12 px-4 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-bold text-white heading-font">
                    Inquiry Received Successfully!
                  </h4>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto">
                    Thank you, <span className="text-orange-400 font-semibold">{formData.name}</span>. Your 1-Day Free Trial Pass has been reserved at ARG FITNESS, Rehla.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-left space-y-1.5 max-w-xs mx-auto">
                  <p className="text-slate-400">Name: <span className="text-white font-medium">{formData.name}</span></p>
                  <p className="text-slate-400">Phone: <span className="text-white font-medium">{formData.phone}</span></p>
                  <p className="text-slate-400">Selected Goal: <span className="text-orange-400 font-medium">{formData.goal}</span></p>
                  <p className="text-slate-400">Time Slot: <span className="text-amber-400 font-medium">{formData.timing}</span></p>
                </div>

                <div className="flex flex-col gap-2 pt-2 max-w-xs mx-auto">
                  <button
                    onClick={handleWhatsAppSend}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Confirm Directly on WhatsApp</span>
                  </button>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', goal: 'Fat Loss & HIIT Cardio', timing: 'Morning (5:00 AM – 9:00 AM)', notes: '' });
                    }}
                    className="w-full py-2.5 text-xs text-slate-400 hover:text-white"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Full Name <span className="text-orange-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    WhatsApp / Phone Number <span className="text-orange-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 text-xs font-mono">
                      +91
                    </div>
                    <input
                      type="tel"
                      required
                      placeholder="98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Selected Fitness Goal */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Primary Fitness Goal
                  </label>
                  <select
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="Fat Loss & HIIT Cardio">Fat Loss & HIIT Cardio</option>
                    <option value="Strength & Muscle Building">Strength & Muscle Building (Hypertrophy)</option>
                    <option value="1-on-1 Personal Training">1-on-1 Dedicated Personal Coaching</option>
                    <option value="Functional & Core Fitness">Functional Stamina & Core Mobility</option>
                    <option value="General Fitness & Lifestyle">General Fitness & Active Lifestyle</option>
                  </select>
                </div>

                {/* Preferred Slot */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Preferred Workout Timing
                  </label>
                  <select
                    value={formData.timing}
                    onChange={(e) => setFormData({ ...formData, timing: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="Early Morning (5:00 AM – 8:00 AM)">Early Morning (5:00 AM – 8:00 AM)</option>
                    <option value="Morning (8:00 AM – 11:30 AM)">Morning (8:00 AM – 11:30 AM)</option>
                    <option value="Evening (4:00 PM – 7:00 PM)">Evening (4:00 PM – 7:00 PM)</option>
                    <option value="Night (7:00 PM – 9:00 PM)">Night (7:00 PM – 9:00 PM)</option>
                  </select>
                </div>

                {/* Optional note */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Additional Queries (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Any previous injury, specific trainer requirement, or dietary query..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-xl shadow-orange-500/25 text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer glow-orange"
                >
                  {loading ? (
                    <span>Reserving Free Pass...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Claim 1-Day Free Pass & Book Slot</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-500">
                  🔒 We respect your privacy. No spam. You'll receive free access confirmation.
                </p>

              </form>
            )}

          </div>

        </div>

        {/* FAQs Accordion Section */}
        <div className="max-w-3xl mx-auto pt-8">
          <div className="text-center mb-8 space-y-1">
            <h3 className="text-2xl font-black text-white heading-font">
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-slate-400">Everything you need to know before stepping into ARG FITNESS</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index}
                  className="rounded-2xl bg-[#0d1322] border border-slate-800 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="text-sm sm:text-base font-bold text-white">
                      {faq.question}
                    </span>
                    <span className={`text-orange-400 font-bold text-lg transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}>
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
