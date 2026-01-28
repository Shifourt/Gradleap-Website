import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Sparkles } from "lucide-react";
import { TRAINERS } from "@/src/utils/constants";

const TrainerCard = ({ trainer }: { trainer: any }) => (
  <motion.div 
    whileHover={{ y: -10 }} // Subtle lift
    className="h-full min-h-[420px] w-[300px] md:w-[400px] bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col overflow-hidden group shrink-0 select-none relative hover:z-50"
  >
    {/* Image Area */}
    <div className="relative h-52 md:h-60 overflow-hidden bg-slate-100 dark:bg-slate-800 pointer-events-none">
      <img
        src={trainer.image}
        alt={trainer.name}
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
      />
      <div className="absolute bottom-4 left-6">
        <span className="px-3 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full">
          {trainer.role.split('|')[0]}
        </span>
      </div>
    </div>

    {/* Text Area */}
    <div className="p-6 md:p-8 flex flex-col flex-grow group-hover:pb-10 transition-all duration-500">
      <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white tracking-tighter mb-4">
        {trainer.name}
      </h3>
      
      <div className="space-y-4 flex-grow">
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <GraduationCap size={16} />
          </div>
          {/* Qualifications: Expands on hover */}
          <p className="text-[11px] text-slate-600 dark:text-slate-400 font-bold uppercase tracking-tight line-clamp-2 group-hover:line-clamp-none transition-all duration-500">
            {trainer.qualifications}
          </p>
        </div>
        
        <div className="flex gap-4 border-t border-slate-50 dark:border-slate-800 pt-4">
          <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
            <Award size={16} />
          </div>
          {/* Details: Expands on hover */}
          <p className="text-xs text-slate-500 dark:text-slate-500 font-medium leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-500">
            {trainer.details}
          </p>
        </div>
      </div>

      {/* Subtle "Read Less" hint or indicator can be added here if needed */}
    </div>
  </motion.div>
);

const TrainersSection = () => {
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // We use 4x the list to ensure the infinite drag feels "endless"
  const duplicatedTrainers = [...TRAINERS, ...TRAINERS, ...TRAINERS, ...TRAINERS];

  return (
    <section className="py-24 bg-slate-50 dark:bg-[#020617] relative overflow-hidden">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6">
             <Sparkles size={12} /> The Faculty
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
            Meet the <span className="text-primary">Masters.</span>
          </h2>
          <p className="mt-6 text-slate-500 dark:text-slate-400 text-base md:text-lg font-medium max-w-lg">Expert mentorship from university lecturers, industry leaders, and global researchers.</p>
        </div>
      </div>

      {/* --- DRAGGABLE INFINITE CAROUSEL --- */}
      <div 
        className="relative w-full overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Edge Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-slate-50 dark:from-[#020617] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-slate-50 dark:from-[#020617] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 md:gap-8 px-6 my-8"
          drag="x"
          // Constraints ensure they can't drag the cards off the screen entirely
          dragConstraints={{ left: -2000, right: 2000 }} 
          dragElastic={0.1}
          animate={{
            x: isPaused ? undefined : [0, -1500], // Adjust -1500 based on card width * length
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
          style={{ width: "max-content" }}
        >
          {duplicatedTrainers.map((trainer, idx) => (
            <TrainerCard key={`${trainer.id}-${idx}`} trainer={trainer} />
          ))}
        </motion.div>
      </div>

      <div className="mt-12 text-center hidden md:block">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
          Scroll or Drag to Explore
        </p>
      </div>
    </section>
  );
};

export default TrainersSection;