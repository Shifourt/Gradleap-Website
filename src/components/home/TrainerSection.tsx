import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ChevronLeft, ChevronRight, GraduationCap, Award, Sparkles } from "lucide-react";
import { TRAINERS } from "@/src/utils/constants";

// --- 1. Single Card Component ---
// Added 'h-auto' for mobile to prevent overflow if text is long
const TrainerCard = ({ trainer }) => (
  <div className="h-full min-h-[420px] md:h-[480px] w-full bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:border-primary/30 transition-all duration-500 flex flex-col overflow-hidden group relative">
    
    {/* Image Area */}
    <div className="relative h-56 md:h-60 overflow-hidden bg-slate-100 dark:bg-slate-800">
      <img
        src={trainer.image}
        alt={trainer.name}
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
      />
      <div className="absolute bottom-4 left-6">
        <span className="px-3 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
          {trainer.role.split('|')[0]}
        </span>
      </div>
    </div>

    {/* Text Area */}
    <div className="p-6 md:p-8 flex flex-col flex-grow">
      <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white tracking-tighter leading-tight mb-4">
        {trainer.name}
      </h3>

      <div className="space-y-4 flex-grow">
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <GraduationCap size={16} />
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 font-bold uppercase tracking-tight">
            {trainer.qualifications}
          </p>
        </div>
        
        <div className="flex gap-4 border-t border-slate-50 dark:border-slate-800 pt-4">
          <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
            <Award size={16} />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-500 font-medium leading-relaxed italic line-clamp-3">
            {trainer.details}
          </p>
        </div>
      </div>
    </div>
  </div>
);

// --- 2. Main Section Component ---
const TrainersSection = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1); // Default to 1 to match server-side mobile first
  
  // Update cards based on viewport
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setCardsToShow(1);
      else if (window.innerWidth < 1280) setCardsToShow(2);
      else setCardsToShow(3);
    };
    handleResize(); // Call once on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, TRAINERS.length - cardsToShow);

  const nextSlide = () => setStartIndex((prev) => Math.min(prev + 1, maxIndex));
  const prevSlide = () => setStartIndex((prev) => Math.max(prev - 1, 0));

  // --- Swipe Logic for Mobile ---
  const onDragEnd = (event, info) => {
    const threshold = 50; // Drag distance required to trigger swipe
    if (info.offset.x < -threshold && startIndex < maxIndex) {
      nextSlide();
    } else if (info.offset.x > threshold && startIndex > 0) {
      prevSlide();
    }
  };

  return (
    <section className="py-16 md:py-24 bg-slate-50 dark:bg-[#020617] transition-colors relative overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/5 blur-[120px] rounded-full -mr-32 -mt-32 z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6">
               <Sparkles size={12} /> The Faculty
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
              Meet the <span className="text-primary">Masters.</span>
            </h2>
            <p className="mt-6 text-slate-500 dark:text-slate-400 text-base md:text-lg font-medium max-w-lg">
              Expert mentorship from university lecturers, industry leaders, and global researchers.
            </p>
          </div>
          
          {/* Controls - Hidden on very small screens if desired, but kept for logic */}
          <div className="flex gap-3 md:gap-4">
             {/* Same buttons as before, just slight styling tweaks */}
             <button
                onClick={prevSlide}
                disabled={startIndex === 0}
                className={`w-12 h-12 md:w-14 md:h-14 rounded-full border flex items-center justify-center transition-all ${
                  startIndex === 0
                    ? "border-slate-200 text-slate-300 dark:border-slate-800 dark:text-slate-700 cursor-not-allowed"
                    : "border-slate-300 text-slate-900 dark:border-slate-700 dark:text-white hover:bg-primary hover:border-primary hover:text-white shadow-xl"
                }`}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextSlide}
                disabled={startIndex >= maxIndex}
                className={`w-12 h-12 md:w-14 md:h-14 rounded-full border flex items-center justify-center transition-all ${
                  startIndex >= maxIndex
                    ? "border-slate-200 text-slate-300 dark:border-slate-800 dark:text-slate-700 cursor-not-allowed"
                    : "border-slate-300 text-slate-900 dark:border-slate-700 dark:text-white hover:bg-primary hover:border-primary hover:text-white shadow-xl"
                }`}
              >
                <ChevronRight size={24} />
              </button>
          </div>
        </div>

        {/* Carousel Viewport */}
        <div className="relative overflow-hidden cursor-grab active:cursor-grabbing">
          <motion.div
            className="flex"
            // --- FIX 1: Calculated Width based on Total Items vs Visible Items ---
            style={{ 
                width: `${(TRAINERS.length / cardsToShow) * 100}%` 
            }}
            // --- FIX 2: Move by percentage of the TRACK, not percentage of the item ---
            animate={{ 
                x: `-${startIndex * (100 / TRAINERS.length)}%` 
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            // --- FIX 3: Swipe Gestures ---
            drag="x"
            dragConstraints={{ left: 0, right: 0 }} // Lock drag to slide switching only (optional, or use specific pixel values)
            dragElastic={0.05} // Minimal elasticity so it doesn't fly off
            onDragEnd={onDragEnd}
          >
            {TRAINERS.map((trainer) => (
              <div
                key={trainer.id}
                // --- FIX 4: Use padding (px-3) instead of GAP to create spacing
                // This keeps the math perfect (100% width includes the padding)
                className="relative px-2 md:px-4 h-full"
                style={{ 
                    width: `${100 / TRAINERS.length}%` 
                }}
              >
                <TrainerCard trainer={trainer} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Progress Bar / Mobile Indicators */}
        <div className="mt-8 md:mt-12 flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                    key={i}
                    onClick={() => setStartIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                        i === startIndex 
                        ? 'w-8 md:w-12 bg-primary' 
                        : 'w-2 md:w-4 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300'
                    }`}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;