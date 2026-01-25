import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, GraduationCap, Award, Linkedin, Twitter, Sparkles } from "lucide-react";
import { TRAINERS } from "@/src/utils/constants";

// --- 1. Single Card Component (Refined for Elite Look) ---
const TrainerCard = ({ trainer }) => (
  <div className="h-[480px] w-full bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:border-primary/30 transition-all duration-500 flex flex-col overflow-hidden group relative">
    
    {/* Image Area with Grayscale Toggle */}
    <div className="relative h-60 overflow-hidden bg-slate-100 dark:bg-slate-800">
      <img
        src={trainer.image}
        alt={trainer.name}
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
      />

      {/* Role Badge */}
      <div className="absolute bottom-4 left-6">
        <span className="px-3 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
          {trainer.role.split('|')[0]} {/* Shortened version for badge */}
        </span>
      </div>
    </div>

    {/* Text Area */}
    <div className="p-8 flex flex-col flex-grow">
      <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter leading-tight mb-4">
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
  const [cardsToShow, setCardsToShow] = useState(3);
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setCardsToShow(1);
      else if (window.innerWidth < 1024) setCardsToShow(2);
      else setCardsToShow(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, TRAINERS.length - cardsToShow);

  const nextSlide = () => setStartIndex((prev) => Math.min(prev + 1, maxIndex));
  const prevSlide = () => setStartIndex((prev) => Math.max(prev - 1, 0));

  return (
    <section className="py-24 bg-slate-50 dark:bg-[#020617] transition-colors relative overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -mr-64 -mt-64 z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6">
               <Sparkles size={12} /> The Faculty
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
              Meet the <span className="text-primary italic">Masters.</span>
            </h2>
            <p className="mt-6 text-slate-500 dark:text-slate-400 text-lg font-medium max-w-lg">
              Expert mentorship from university lecturers, industry leaders, and global researchers.
            </p>
          </div>
          
          {/* Controls */}
          {TRAINERS.length > cardsToShow && (
            <div className="flex gap-4">
              <button
                onClick={prevSlide}
                disabled={startIndex === 0}
                className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all ${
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
                className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all ${
                  startIndex >= maxIndex
                    ? "border-slate-200 text-slate-300 dark:border-slate-800 dark:text-slate-700 cursor-not-allowed"
                    : "border-slate-300 text-slate-900 dark:border-slate-700 dark:text-white hover:bg-primary hover:border-primary hover:text-white shadow-xl"
                }`}
              >
                <ChevronRight size={24} />
              </button>
            </div>
          )}
        </div>

        {/* Carousel Viewport */}
        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-8"
              animate={{ x: `-${startIndex * (100 / cardsToShow + (cardsToShow > 1 ? 1 : 0))}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              style={{ width: `${(TRAINERS.length / cardsToShow) * 100}%` }}
            >
              {TRAINERS.map((trainer) => (
                <div
                  key={trainer.id}
                  className="relative px-2"
                  style={{ width: `${100 / TRAINERS.length}%` }}
                >
                  <TrainerCard trainer={trainer} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* --- Progress Bar --- */}
        <div className="mt-12 flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <div 
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i === startIndex ? 'w-12 bg-primary' : 'w-4 bg-slate-200 dark:bg-slate-800'}`}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;