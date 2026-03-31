import React from 'react';
import { m } from 'framer-motion';
import { rowOneImages, rowTwoImages } from "@/src/utils/constants";
import { ArrowRight, Zap } from 'lucide-react';

const LiveProgramsCarousel = () => {

  const MarqueeTrack = ({ images, duration }: { images: string[], duration: number }) => {
    // Quadruple the images for a seamless loop on any screen width
    const seamlessList = [...images, ...images, ...images, ...images];

    return (
      <div className="flex overflow-hidden mb-8 group">
        <m.div
          className="flex gap-6 pr-6"
          initial={{ x: "-50%" }}
          animate={{ x: "0%" }}
          transition={{
            duration: duration,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          {seamlessList.map((src, i) => (
            <div
              key={i}
              className="relative w-[280px] h-[180px] md:w-[400px] md:h-[260px] rounded-[2rem] overflow-hidden shrink-0 cursor-pointer shadow-sm hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 group/card"
            >
              {/* Image: Full color from start, scales and brightens on hover */}
              <img 
                src={src} 
                alt="Live Program" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-110 group-hover/card:brightness-110" 
              />
              
              {/* Overlay: A soft gradient that only appears on hover to add depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 flex items-end p-6">
                 <p className="text-white text-xs font-black uppercase tracking-[0.2em]">We Grow Together</p>
              </div>

              {/* Border Glow: Subtle border that highlights the card on hover */}
              <div className="absolute inset-0 border-2 border-primary/0 group-hover/card:border-primary/40 rounded-[2rem] transition-colors duration-500" />
            </div>
          ))}
        </m.div>
      </div>
    );
  };

  return (
    <section className="py-24 relative overflow-hidden">
      
      {/* --- HEADER --- */}
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row items-end justify-between gap-8 relative z-20">
        <div className="max-w-2xl">
          <m.div 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs mb-4"
          >
            <Zap size={14} /> Live In Action
          </m.div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-6 leading-none">
            Inside the <span className="text-primary">Cohorts.</span>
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

        <MarqueeTrack images={rowOneImages} duration={60} />
        <MarqueeTrack images={rowTwoImages} duration={80} />

      </div>

    </section>
  );
};

export default LiveProgramsCarousel;