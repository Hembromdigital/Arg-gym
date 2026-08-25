import React, { useState } from 'react';
import { Dumbbell, Flame, Trophy, Zap, ArrowRight, CheckCircle2, Sparkles, Clock, Target } from 'lucide-react';
import { PROGRAMS } from '../data/gymData';
import { ProgramItem } from '../types';

interface ProgramsProps {
  onOpenTrialModal: (goal?: string) => void;
}

export const Programs: React.FC<ProgramsProps> = ({ onOpenTrialModal }) => {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dumbbell':
        return <Dumbbell className="w-6 h-6 text-orange-400" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-orange-400" />;
      case 'Trophy':
        return <Trophy className="w-6 h-6 text-amber-400" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-yellow-400" />;
      default:
        return <Dumbbell className="w-6 h-6 text-orange-400" />;
    }
  };

  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090d16] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-orange-400 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tailored Workout Programs</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white heading-font tracking-tight">
            Specialized Training For Every <span className="text-gradient-orange">Fitness Goal</span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Whether you want to shed stubborn weight, pack on dense muscle, or work with a certified personal coach, ARG FITNESS provides structured pathways for guaranteed results.
          </p>
        </div>

        {/* 4 Program Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMS.map((program) => (
            <div
              key={program.id}
              id={`program-card-${program.id}`}
              className="group rounded-2xl bg-[#0d1322] border border-slate-800/90 hover:border-orange-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:shadow-2xl hover:shadow-orange-500/10"
            >
              {/* Image Preview & Badge */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1322] via-[#0d1322]/40 to-transparent" />
                
                {program.badge && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-orange-500 text-white shadow-md">
                    {program.badge}
                  </span>
                )}

                <div className="absolute bottom-3 left-4 flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center shadow-lg">
                    {getIcon(program.iconName)}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-orange-400" />
                      {program.duration}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                      {program.intensity}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                    {program.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 line-clamp-3 leading-relaxed">
                    {program.shortDesc}
                  </p>
                </div>

                {/* Key features bullets */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                  {program.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedProgram(program)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-xs font-semibold text-slate-200 hover:text-white border border-slate-700 transition-all text-center cursor-pointer"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => onOpenTrialModal(program.title)}
                    className="p-2.5 rounded-xl bg-orange-500/10 hover:bg-orange-500 text-orange-400 hover:text-white border border-orange-500/30 transition-all cursor-pointer"
                    title="Book Trial Pass for this program"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Program Details Modal */}
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div 
              className="bg-[#0d1322] border border-slate-700 max-w-lg w-full rounded-2xl p-6 relative shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center">
                    {getIcon(selectedProgram.iconName)}
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white heading-font">
                      {selectedProgram.title}
                    </h3>
                    <p className="text-xs text-orange-400 font-medium">
                      Intensity: {selectedProgram.intensity} • {selectedProgram.duration}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800 text-xs font-bold"
                >
                  ✕
                </button>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedProgram.fullDesc}
              </p>

              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5" />
                  <span>Ideal For</span>
                </p>
                <p className="text-xs text-slate-200">{selectedProgram.idealFor}</p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Program Inclusions & Facilities:
                </p>
                <div className="space-y-1.5">
                  {selectedProgram.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => {
                    const title = selectedProgram.title;
                    setSelectedProgram(null);
                    onOpenTrialModal(title);
                  }}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg shadow-orange-500/20 text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Start Free Trial For This Program</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
