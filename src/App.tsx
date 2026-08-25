import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Programs } from './components/Programs';
import { BmiCalculator } from './components/BmiCalculator';
import { Memberships } from './components/Memberships';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Reviews } from './components/Reviews';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { TrialModal } from './components/TrialModal';
import { FloatingCTA } from './components/FloatingCTA';

export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedGoalForModal, setSelectedGoalForModal] = useState<string | undefined>(undefined);

  const handleOpenTrialModal = (goal?: string) => {
    setSelectedGoalForModal(goal);
    setTrialModalOpen(true);
  };

  const handleCloseTrialModal = () => {
    setTrialModalOpen(false);
    setSelectedGoalForModal(undefined);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col selection:bg-orange-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar onOpenTrialModal={handleOpenTrialModal} />

      {/* Main Content Area */}
      <main className="flex-grow">
        <Hero onOpenTrialModal={handleOpenTrialModal} />
        <Programs onOpenTrialModal={handleOpenTrialModal} />
        <BmiCalculator onOpenTrialModal={handleOpenTrialModal} />
        <Memberships onOpenTrialModal={handleOpenTrialModal} />
        <WhyChooseUs onOpenTrialModal={handleOpenTrialModal} />
        <Reviews />
        <LocationContact initialGoal={selectedGoalForModal} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Floating Sticky CTA */}
      <FloatingCTA onOpenTrialModal={() => handleOpenTrialModal()} />

      {/* 1-Day Free Pass Booking Modal */}
      <TrialModal 
        isOpen={trialModalOpen} 
        onClose={handleCloseTrialModal} 
        initialGoal={selectedGoalForModal} 
      />
    </div>
  );
}
