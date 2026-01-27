// Home.tsx
import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturesSection from '../components/home/FeaturesSection';
import FeaturedCoursesSection from '../components/home/FeaturedCoursesSection';
import CareerServices from '../components/home/CareerServices';
import EbookSection from '../components/home/EbookSection';
import ContactSection from '../components/home/ContactSection';
import LiveProgramsCarousel from '../components/home/LiveProgramsCarousel';
// Import the new button
import FloatingContactBtn from '../components/home/FloatingContactBtn';
import TrainerSection from '../components/home/TrainerSection';

const Home = () => {
  return (
    <div className="overflow-x-hidden bg-slate-50 dark:bg-slate-950 relative">
      <HeroSection />
      <FeaturesSection />
      <FeaturedCoursesSection />
      <TrainerSection />
      <CareerServices />
      <EbookSection />
      <LiveProgramsCarousel />
      <ContactSection />
      
      {/* Add the Floating Button Here */}
      <FloatingContactBtn />
    </div>
  );
};

export default Home;