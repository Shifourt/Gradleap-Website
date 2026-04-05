import React, { useState, useEffect, useRef } from "react";
import { m, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Loader2,
  UserCircle,
  X
} from "lucide-react";
import { instructorService } from "../../api/instructorService";
import { getMediaUrl } from "../../utils/mediaUrl";

// --- 1. COMPACT TRAINER CARD ---
const TrainerCard = ({ trainer, onOpenProfile }: { trainer: any, onOpenProfile: () => void }) => {
  const photoUrl = getMediaUrl(trainer.photo) || `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=0D8ABC&color=fff`;

  return (
    <div className="w-[260px] bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-6 flex flex-col items-center text-center group hover:shadow-2xl hover:border-primary/20 transition-all duration-500 shrink-0">

      {/* Image Wrapper */}
      <div className="w-24 h-24 rounded-full overflow-hidden mb-5 border-4 border-slate-50 dark:border-slate-800 group-hover:border-primary/10 transition-all duration-500 shadow-inner shrink-0">
        <img
          src={photoUrl}
          alt={trainer.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>

      {/* Identity */}
      <div className="mb-6 w-full flex flex-col items-center flex-1">
        <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight mb-2 line-clamp-1">
          {trainer.name}
        </h3>
        <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/5 px-3 py-1.5 rounded-full inline-block truncate max-w-full">
          {trainer.designation || "Master Instructor"}
        </span>
      </div>

      {/* View Profile Button */}
      <button
        onClick={onOpenProfile}
        className="w-full py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-[10px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm flex items-center justify-center gap-2"
      >
        <UserCircle size={14} /> View Profile
      </button>
    </div>
  );
};

// --- 2. MAIN SECTION COMPONENT ---
const TrainersSection = () => {
  const [trainers, setTrainers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Modal State
  const [selectedTrainer, setSelectedTrainer] = useState<any | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasFetched) {
          fetchTrainers();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasFetched]);

  const fetchTrainers = async () => {
    try {
      setLoading(true);
      console.log("DEBUG [TrainersSection]: Starting fetch...");
      
      const response = await instructorService.getInstructors();
      
      // Triple-check the data structure
      const finalData = Array.isArray(response) ? response : (response?.results || []);
      
      console.log("DEBUG [TrainersSection]: Raw response:", response);
      console.log("DEBUG [TrainersSection]: Processed list:", finalData);
      console.log("DEBUG [TrainersSection]: Count:", finalData.length);

      setTrainers(finalData);
      setHasFetched(true);
    } catch (err) {
      console.error("❌ Failed to fetch instructors:", err);
    } finally {
      setLoading(false);
    }
  };

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedTrainer) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedTrainer]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo = direction === 'left'
        ? scrollLeft - clientWidth / 1.5
        : scrollLeft + clientWidth / 1.5;

      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (loading) return (
    <div className="py-24 flex flex-col items-center justify-center">
      <Loader2 className="animate-spin text-primary mb-4" size={40} />
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Syncing Master Faculty...</p>
    </div>
  );

  // LOG IF WE ARE HIDING THE SECTION
  if (hasFetched && trainers.length === 0) {
    console.warn("DEBUG [TrainersSection]: Section is hidden because trainers.length is empty.");
    return null;
  }

  return (
    <section ref={sectionRef} className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              <Sparkles size={12} /> The Brains Behind GradLeap
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
              Meet Your <span className="text-primary">Mentors.</span>
            </h2>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => scroll('left')}
              className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all shadow-xl active:scale-90"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all shadow-xl active:scale-90"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Scrollable Cards */}
        <div
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto no-scrollbar pb-12 scroll-smooth"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {trainers.map((trainer) => (
            <m.div
              key={trainer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ scrollSnapAlign: 'center' }}
            >
              <TrainerCard
                trainer={trainer}
                onOpenProfile={() => setSelectedTrainer(trainer)}
              />
            </m.div>
          ))}
        </div>
      </div>

      {/* --- 3. TRAINER PROFILE MODAL --- */}
      <AnimatePresence>
        {selectedTrainer && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTrainer(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <m.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedTrainer(null)}
                className="absolute top-4 right-4 p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-500 rounded-full transition-colors z-20"
              >
                <X size={20} />
              </button>

              {/* Left: Quick Identity */}
              <div className="bg-slate-50 dark:bg-slate-800/50 p-10 flex flex-col items-center justify-center md:w-2/5 border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-800 relative shrink-0">
                <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-4 border-white dark:border-slate-700 shadow-xl">
                  <img
                    src={getMediaUrl(selectedTrainer.photo) || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedTrainer.name)}&background=0D8ABC&color=fff`}
                    alt={selectedTrainer.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white text-center mb-2 leading-tight">
                  {selectedTrainer.name}
                </h3>
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] text-center bg-primary/10 px-4 py-1.5 rounded-full">
                  {selectedTrainer.designation || "Master Instructor"}
                </span>
              </div>

              {/* Right: Detailed Info (WITH OVERFLOW FIXES) */}
              <div className="p-8 md:p-10 md:w-3/5 overflow-y-auto no-scrollbar flex-1 min-w-0">

                {/* Clean Bio Formatting overrides backend styles */}
                <div className="mb-8 w-full">
                  <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4 flex items-center gap-2">
                    <UserCircle size={16} className="text-primary" /> Professional Bio
                  </h4>
                  {/* 🛠️ THE FIX: Added whitespace-normal, break-words, and max-w-full overrides */}
                  <div
                    className="prose prose-sm dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 [&_*]:!bg-transparent [&_*]:!text-slate-700 dark:[&_*]:!text-slate-300 [&_*]:!font-sans [&_*]:!text-sm [&_*]:!whitespace-normal [&_*]:!break-words [&_*]:!max-w-full leading-relaxed overflow-hidden"
                    dangerouslySetInnerHTML={{ __html: selectedTrainer.bio || "No professional bio provided." }}
                  />
                </div>

                {selectedTrainer.about && (
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 w-full">
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">
                      About
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 italic leading-relaxed break-words">
                      "{selectedTrainer.about}"
                    </p>
                  </div>
                )}
              </div>

            </m.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default TrainersSection;