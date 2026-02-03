import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Sparkles, Loader2 } from "lucide-react";
import { instructorService } from "../../api/instructorService";

const TrainerCard = ({ trainer }: { trainer: any }) => (
  <motion.div 
    whileHover={{ y: -10 }} 
    whileTap={{ cursor: "grabbing" }}
    className="h-full min-h-[420px] w-[300px] md:w-[400px] bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col overflow-hidden group shrink-0 select-none relative hover:z-50"
  >
    {/* Image Area */}
    <div className="relative h-52 md:h-60 overflow-hidden bg-slate-100 dark:bg-slate-800 pointer-events-none">
      <img
        src={trainer.photo}
        alt={trainer.name}
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
      />
      <div className="absolute bottom-4 left-6">
        <span className="px-3 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
          {trainer.occupation}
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
          <p className="text-[11px] text-slate-600 dark:text-slate-400 font-bold uppercase tracking-tight line-clamp-2 group-hover:line-clamp-none transition-all duration-500">
            {/* If backend has no bio, we use a default meaningful string */}
            {trainer.bio}
          </p>
        </div>
        
        <div className="flex gap-4 border-t border-slate-50 dark:border-slate-800 pt-4">
          <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
            <Award size={16} />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-500 font-medium leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-500">
            Dedicated to providing world-class industry insights and hands-on mentorship at Foring IT.
          </p>
        </div>
      </div>
    </div>
  </motion.div>
);

const TrainersSection = () => {
  const [trainers, setTrainers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const data = await instructorService.getInstructors();
        setTrainers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch instructors:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  // We duplicate the items to create the infinite loop effect
  const duplicatedTrainers = [...trainers, ...trainers, ...trainers, ...trainers];

  if (loading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-primary mb-4" size={40} />
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Loading Experts...</p>
      </div>
    );
  }

  if (trainers.length === 0) return null;

  return (
    <section className="py-24 relative overflow-hidden bg-white dark:bg-slate-950">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-20">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6"
          >
             <Sparkles size={12} /> The Faculty
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
            Meet the <span className="text-primary">Masters.</span>
          </h2>
          <p className="mt-6 text-slate-500 dark:text-slate-400 text-base md:text-lg font-medium max-w-lg">
            Direct mentorship from industry leaders, global researchers, and experienced engineers.
          </p>
        </div>
      </div>

      {/* Carousel Container */}
      <div 
        className="relative w-full overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Edge Overlays for smooth fading */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-60 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-60 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 md:gap-8 px-6 my-8"
          drag="x"
          // This allows users to drag back and forth infinitely
          dragConstraints={{ left: -5000, right: 0 }} 
          animate={{
            x: isPaused ? undefined : [0, -2500], 
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 60, 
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
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] animate-pulse">
          Click & Drag to explore the faculty
        </p>
      </div>
    </section>
  );
};

export default TrainersSection;