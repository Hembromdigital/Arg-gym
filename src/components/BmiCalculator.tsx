import React, { useState, useMemo } from 'react';
import { Calculator, Activity, ArrowRight, HeartPulse, Droplets, Flame, Sparkles, CheckCircle2 } from 'lucide-react';
import { BmiResult } from '../types';

interface BmiCalculatorProps {
  onOpenTrialModal: (goal?: string) => void;
}

export const BmiCalculator: React.FC<BmiCalculatorProps> = ({ onOpenTrialModal }) => {
  const [heightCm, setHeightCm] = useState<number>(172);
  const [weightKg, setWeightKg] = useState<number>(68);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(25);
  const [activity, setActivity] = useState<'sedentary' | 'moderate' | 'active'>('moderate');

  // Interactive calculation
  const result: BmiResult = useMemo(() => {
    const heightInMeters = heightCm / 100;
    const rawBmi = weightKg / (heightInMeters * heightInMeters);
    const bmi = parseFloat(rawBmi.toFixed(1));

    // Ideal weight bounds for normal BMI (18.5 to 24.9)
    const minHealthyWeight = Math.round(18.5 * heightInMeters * heightInMeters);
    const maxHealthyWeight = Math.round(24.9 * heightInMeters * heightInMeters);

    let category: BmiResult['category'] = 'Normal weight';
    let color = '#22c55e'; // Green
    let advice = 'Great job! Your weight is in the healthy zone. Focus on strength training and muscle toning.';
    let recommendedProgram = 'Strength & Muscle Building';

    if (bmi < 18.5) {
      category = 'Underweight';
      color = '#38bdf8'; // Blue
      advice = 'You are below the optimal weight range. We recommend a high-protein caloric surplus diet with progressive overload weight training.';
      recommendedProgram = 'Strength & Muscle Building';
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      category = 'Normal weight';
      color = '#22c55e'; // Green
      advice = 'Optimal BMI range! Ideal for body recomposition, enhancing stamina, and building functional lean muscle.';
      recommendedProgram = 'Functional & Core Fitness';
    } else if (bmi >= 25.0 && bmi <= 29.9) {
      category = 'Overweight';
      color = '#f97316'; // Orange
      advice = 'Slightly above the healthy spectrum. A combination of HIIT cardio, metabolic circuits, and strength resistance will yield fast results.';
      recommendedProgram = 'Fat Loss & HIIT Cardio';
    } else {
      category = 'Obese';
      color = '#ef4444'; // Red
      advice = 'Prioritize cardiovascular conditioning, calorie-deficit nutrition, and guided personal coaching to safely drop body fat.';
      recommendedProgram = '1-on-1 Personal Training';
    }

    // Basal Metabolic Rate (Mifflin-St Jeor Formula)
    let bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
    bmr = gender === 'male' ? bmr + 5 : bmr - 161;

    const activityMultipliers = {
      sedentary: 1.2,
      moderate: 1.55,
      active: 1.75,
    };
    const tdee = Math.round(bmr * activityMultipliers[activity]);

    // Water intake estimate (around 35ml per kg + exercise bonus)
    const waterLitres = (weightKg * 0.035 + (activity === 'active' ? 0.8 : 0.4)).toFixed(1);

    return {
      bmi,
      category,
      color,
      healthyWeightRange: `${minHealthyWeight} kg – ${maxHealthyWeight} kg`,
      dailyCalories: tdee,
      waterIntake: `${waterLitres} L/day`,
      advice,
      recommendedProgram,
    };
  }, [heightCm, weightKg, gender, age, activity]);

  // Visual Gauge needle position calculation: maps BMI 14 -> 0%, 40 -> 100%
  const gaugePercentage = Math.min(100, Math.max(0, ((result.bmi - 14) / (40 - 14)) * 100));

  return (
    <section id="bmi-calculator" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090d16] relative border-t border-slate-900">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-orange-600/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-orange-400 uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Health Tool</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white heading-font tracking-tight">
            Calculate Your <span className="text-gradient-orange">BMI & Fitness Metrics</span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Discover your Body Mass Index, target calorie intake, ideal weight range, and get a customized workout recommendation for ARG FITNESS.
          </p>
        </div>

        {/* 2-Column Calculator Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Inputs */}
          <div className="lg:col-span-7 bg-[#0d1322] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-orange-400" />
                <span>Enter Your Body Stats</span>
              </h3>
              <span className="text-xs text-slate-400">Live Instant Analysis</span>
            </div>

            {/* Gender Selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Gender
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-3 px-4 rounded-xl text-sm font-bold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    gender === 'male'
                      ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span>Male</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-3 px-4 rounded-xl text-sm font-bold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    gender === 'female'
                      ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span>Female</span>
                </button>
              </div>
            </div>

            {/* Height Slider & Input */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Height
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-extrabold text-orange-400">{heightCm} cm</span>
                  <span className="text-xs text-slate-400 font-mono">
                    ({Math.floor(heightCm / 30.48)}' {Math.round((heightCm % 30.48) / 2.54)}")
                  </span>
                </div>
              </div>
              <input
                type="range"
                min="120"
                max="220"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>120 cm (3'11")</span>
                <span>170 cm (5'7")</span>
                <span>220 cm (7'2")</span>
              </div>
            </div>

            {/* Weight Slider & Input */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Weight
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-extrabold text-amber-400">{weightKg} kg</span>
                  <span className="text-xs text-slate-400 font-mono">
                    ({Math.round(weightKg * 2.20462)} lbs)
                  </span>
                </div>
              </div>
              <input
                type="range"
                min="35"
                max="160"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>35 kg</span>
                <span>80 kg</span>
                <span>160 kg</span>
              </div>
            </div>

            {/* Age & Activity Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Age (Years)
                </label>
                <input
                  type="number"
                  min="14"
                  max="90"
                  value={age}
                  onChange={(e) => setAge(Math.max(14, Math.min(90, Number(e.target.value))))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-white font-bold focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Activity Level
                </label>
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-sm font-medium focus:outline-none focus:border-orange-500"
                >
                  <option value="sedentary">Sedentary (Desk Job)</option>
                  <option value="moderate">Moderate (Gym 3-4 days)</option>
                  <option value="active">Active (Gym 5-6 days / Hard training)</option>
                </select>
              </div>
            </div>

          </div>

          {/* Right Column: Instant Live Results & Breakdown */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#0d1322] to-[#090d16] border border-orange-500/30 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            
            <div className="space-y-6">
              
              {/* Score Display */}
              <div className="text-center space-y-2 pb-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Your Calculated BMI
                </p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-5xl sm:text-6xl font-black heading-font text-white">
                    {result.bmi}
                  </span>
                  <div className="text-left">
                    <span 
                      className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white shadow-md"
                      style={{ backgroundColor: result.color }}
                    >
                      {result.category}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-1">Status Code</p>
                  </div>
                </div>
              </div>

              {/* Visual Spectrum Bar */}
              <div className="space-y-2">
                <div className="relative h-4 rounded-full overflow-hidden bg-slate-800 flex">
                  <div className="h-full w-[25%] bg-sky-500" title="Underweight (< 18.5)" />
                  <div className="h-full w-[35%] bg-emerald-500" title="Normal (18.5 - 24.9)" />
                  <div className="h-full w-[20%] bg-orange-500" title="Overweight (25 - 29.9)" />
                  <div className="h-full w-[20%] bg-red-500" title="Obese (>= 30)" />
                </div>

                {/* Marker pointer */}
                <div className="relative h-4">
                  <div 
                    className="absolute top-0 -translate-x-1/2 flex flex-col items-center transition-all duration-300"
                    style={{ left: `${gaugePercentage}%` }}
                  >
                    <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[6px] border-b-white" />
                    <span className="text-[10px] font-mono font-bold text-white bg-slate-800 px-1 rounded">
                      {result.bmi}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between text-[9px] text-slate-400 font-mono pt-1">
                  <span>Under &lt;18.5</span>
                  <span>Normal 18.5-24.9</span>
                  <span>Over 25-29.9</span>
                  <span>Obese &ge;30</span>
                </div>
              </div>

              {/* Mini Health Metrics Cards */}
              <div className="grid grid-cols-3 gap-2.5 pt-2">
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                  <Flame className="w-4 h-4 text-orange-400 mx-auto mb-1" />
                  <p className="text-[10px] text-slate-400">Daily Calories</p>
                  <p className="text-xs sm:text-sm font-bold text-white font-mono">{result.dailyCalories} kcal</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                  <Droplets className="w-4 h-4 text-sky-400 mx-auto mb-1" />
                  <p className="text-[10px] text-slate-400">Water Target</p>
                  <p className="text-xs sm:text-sm font-bold text-white font-mono">{result.waterIntake}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                  <HeartPulse className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                  <p className="text-[10px] text-slate-400">Ideal Weight</p>
                  <p className="text-xs font-bold text-white font-mono truncate">{result.healthyWeightRange}</p>
                </div>
              </div>

              {/* Expert Advice Box */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                <p className="text-xs font-bold text-orange-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Coach's Guidance</span>
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {result.advice}
                </p>
              </div>

            </div>

            {/* CTA to get customized plan for this BMI */}
            <div className="pt-6">
              <button
                onClick={() => onOpenTrialModal(`Goal for BMI ${result.bmi} (${result.category})`)}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer glow-orange"
              >
                <span>Claim Workout Plan for {result.category}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
