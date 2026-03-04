// Home.tsx
import React from 'react';
import HeroSection from '../../components/home/HeroSection';
import FeaturesSection from '../../components/home/FeaturesSection';
import FeaturedCoursesSection from '../../components/home/FeaturedCoursesSection';
import CareerServices from '../../components/home/CareerServices';
import EbookSection from '../../components/home/EbookSection';
import ContactSection from '../../components/home/ContactSection';
import LiveProgramsCarousel from '../../components/home/LiveProgramsCarousel';
import FloatingContactBtn from '../../components/home/FloatingContactBtn';
import TrainerSection from '../../components/home/TrainerSection';
// Import the new background
import NeuralCircuitBackground from '../../components/home/NeuralCircuitBackground';

const Home = () => {
  return (
    // Removed "overflow-x-hidden" here to avoid conflict with sticky scrolling, 
    // handle overflow on the body or specific sections if needed.
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* 1. THE GLOBAL ALIVE ELEMENT */}
      {/* This sits behind everything with Z-Index 0 */}
      {/* <NeuralCircuitBackground /> */}

      {/* 2. PAGE CONTENT */}
      {/* z-10 ensures text/buttons are clickable and above the canvas */}
      <div className="relative z-10">
        <HeroSection />
        <FeaturesSection />
        <FeaturedCoursesSection />
        <TrainerSection />
        <CareerServices />
        <EbookSection />
        <LiveProgramsCarousel />
        <ContactSection />
      </div>
      
      {/* Floating Elements (highest z-index) */}
      <div className="relative z-20">
        <FloatingContactBtn />
      </div>
    </div>
  );
};

export default Home;