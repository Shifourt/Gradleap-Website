import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { 
  Mail, 
  Phone, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Loader2, 
  UserCircle 
} from "lucide-react";
import { instructorService } from "../../api/instructorService";

const TrainerCard = ({ trainer }: { trainer: any }) => (
  <div className="w-[280px] bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 flex flex-col items-center text-center group hover:shadow-xl transition-all duration-300 shrink-0">
    
    {/* Smaller Image Wrapper */}
    <div className="w-24 h-24 rounded-2xl overflow-hidden mb-4 border-2 border-primary/10 group-hover:border-primary transition-colors">
      <img
        src={trainer.photo}
        alt={trainer.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
    </div>

    {/* Identity */}
    <div className="mb-4">
      <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight">
        {trainer.name}
      </h3>
      <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/5 px-3 py-1 rounded-full mt-2 inline-block">
        {trainer.occupation || "Instructor"}
      </span>
    </div>

    {/* Contact Details (Simpler List) */}
    <div className="w-full pt-4 border-t border-slate-50 dark:border-slate-800 space-y-2">
      <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400">
        <Mail size={12} className="text-primary" />
        {/* <span className="text-[11px] font-medium truncate">{trainer.email}</span> */}
      </div>
    </div>
  </div>
);

const TrainersSection = () => {
  const [trainers, setTrainers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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

  // Manual Arrow Navigation Logic
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth / 2 
        : scrollLeft + clientWidth / 2;
      
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (loading) return (
    <div className="py-24 flex flex-col items-center justify-center">
      <Loader2 className="animate-spin text-primary mb-4" size={40} />
      <p className="text-[10px] font-black uppercase text-slate-400">Loading Master Faculty...</p>
    </div>
  );

  if (trainers.length === 0) return null;

  return (
    <section className="py-24 bg-slate-50/50 dark:bg-slate-950/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header with Navigation Arrows */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
               <Sparkles size={12} /> Meet the Masters
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
              World Class <span className="text-primary">Instructors.</span>
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all shadow-sm active:scale-90"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all shadow-sm active:scale-90"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Container */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-8 scroll-smooth"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {trainers.map((trainer) => (
            <motion.div 
              key={trainer.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              style={{ scrollSnapAlign: 'start' }}
            >
              <TrainerCard trainer={trainer} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;