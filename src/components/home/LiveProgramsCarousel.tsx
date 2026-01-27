import React from 'react';
import { motion } from 'framer-motion';
import {rowOneImages, rowTwoImages} from "@/src/utils/constants"
import { ArrowRight, Zap } from 'lucide-react';

const LiveProgramsCarousel = () => {

  // The Smooth Track Component
  const MarqueeTrack = ({ images, duration }: { images: string[], duration: number }) => {
    // We duplicate the array 4 times to ensure no gaps on wide screens
    // The animation moves from -50% to 0% to create an infinite RIGHT movement effect
    const seamlessList = [...images, ...images, ...images, ...images];

    return (
      <div className="flex overflow-hidden mb-8 group">
        <motion.div
          className="flex gap-6 pr-6" // pr-6 adds gap at end of list
          initial={{ x: "-50%" }}
          animate={{ x: "0%" }}
          transition={{
            duration: duration,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
          // Optional: Pause on hover if you want users to look at details
          // style={{ width: "max-content" }} 
        >
          {seamlessList.map((src, i) => (
            <div
              key={i}
              className="relative w-[280px] h-[180px] md:w-[400px] md:h-[260px] rounded-2xl overflow-hidden shrink-0 transition-all duration-700 hover:scale-[1.02] cursor-pointer"
            >
              {/* Image: Grayscale by default, color on hover */}
              <img 
                src={src} 
                alt="Live Program" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out" 
              />
              {/* Overlay: Subtle darkening that vanishes on hover */}
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>
          ))}
        </motion.div>
      </div>
    );
  };

  return (
    <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      
      {/* --- HEADER --- */}
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row items-end justify-between gap-8 relative z-20">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs mb-4"
          >
            <Zap size={14} /> Live In Action
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-6 leading-none">
            Inside the <span className="text-primary italic">Cohorts.</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed">
            Witness the energy and rigorous debates of our live sessions. 
            Interactive masterclasses designed to reshape your career trajectory.
          </p>
        </div>

        <a 
          href="/about" 
          className="group flex items-center gap-3 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-black uppercase text-[11px] tracking-widest hover:bg-primary dark:hover:bg-primary hover:text-white transition-all shadow-lg hover:shadow-primary/25 shrink-0"
        >
          Know More About GradLeap
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </div>

      {/* --- INFINITE CAROUSEL TRACKS --- */}
      <div className="relative w-full">
        
        {/* Soft Fade Gradients on Edges (Left & Right) */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10 pointer-events-none" />

        {/* Row 1: Duration 60s (Slower)
            Row 2: Duration 80s (Even Slower & Smoother)
            Direction: Moving RIGHT (handled by x: -50% -> 0%)
        */}
        <MarqueeTrack images={rowOneImages} duration={60} />
        <MarqueeTrack images={rowTwoImages} duration={80} />

      </div>

    </section>
  );
};

export default LiveProgramsCarousel;