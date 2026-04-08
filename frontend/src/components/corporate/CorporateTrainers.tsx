import React, { useEffect, useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { instructorService } from '../../api/instructorService';
import { Instructor } from '../../utils/adminTypes';
import { UserCircle, X, Sparkles, Loader2 } from 'lucide-react';
import { getMediaUrl } from "../../utils/mediaUrl";

// --- 1. COMPACT TRAINER CARD (Directly from Homepage Style) ---
const TrainerCard = ({ trainer, onOpenProfile }: { trainer: any, onOpenProfile: () => void }) => {
  const photoUrl = getMediaUrl(trainer.photo) || `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=0D8ABC&color=fff`;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-6 flex flex-col items-center text-center group hover:shadow-2xl hover:border-primary/20 transition-all duration-500 w-full shadow-sm">
      {/* Image Wrapper */}
      <div className="w-24 h-24 rounded-full overflow-hidden mb-5 border-4 border-slate-50 dark:border-slate-800 group-hover:border-primary/10 transition-all duration-500 shadow-inner">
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
          {trainer.designation || "Corporate Coach"}
        </span>
      </div>

      {/* View Profile Button */}
      <button
        onClick={onOpenProfile}
        className="w-full py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-[10px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm flex items-center justify-center gap-2"
      >
        <UserCircle size={14} /> Profile
      </button>
    </div>
  );
};

export const CorporateTrainers = () => {
    const [trainers, setTrainers] = useState<Instructor[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedTrainer, setSelectedTrainer] = useState<any | null>(null);

    const fetchTrainers = async () => {
        try {
            setLoading(true);
            const response = await instructorService.getInstructors();
            const allInstructors = Array.isArray(response) ? response : (response?.results || []);

            // Filter for Corporate related coaches
            const filtered = allInstructors.filter((ins: Instructor) =>
                ins.designation?.toLowerCase().includes('corporate') || 
                ins.designation?.toLowerCase().includes('coach')
            );

            setTrainers(filtered);
        } catch (error) {
            console.error("Failed to fetch trainers:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTrainers();
    }, []);

    // Prevent background scrolling when modal is open
    useEffect(() => {
        if (selectedTrainer) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [selectedTrainer]);

    if (loading) return (
        <div className="py-24 bg-slate-50 dark:bg-slate-900/50 flex flex-col items-center justify-center">
            <Loader2 className="animate-spin text-primary mb-4" size={40} />
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Loading master faculty...</p>
        </div>
    );

    if (trainers.length === 0) return null;

    return (
        <section className="py-16 lg:py-20 bg-slate-50 dark:bg-slate-900/10 relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="mb-12">
                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                        <Sparkles size={12} /> Expert Faculty
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                        Meet Your <span className="text-primary">Master Coaches.</span>
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {trainers.map((trainer, idx) => (
                        <m.div
                            key={trainer.id}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <TrainerCard 
                                trainer={trainer} 
                                onOpenProfile={() => setSelectedTrainer(trainer)} 
                            />
                        </m.div>
                    ))}
                </div>
            </div>

            {/* --- TRAINER PROFILE MODAL --- */}
            <AnimatePresence>
                {selectedTrainer && (
                    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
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
                                className="absolute top-4 right-4 p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-500 rounded-full transition-colors z-20"
                            >
                                <X size={18} />
                            </button>

                            {/* Left: Quick Identity */}
                            <div className="bg-slate-50 dark:bg-slate-800/50 p-8 flex flex-col items-center justify-center md:w-2/5 border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-800 shrink-0">
                                <div className="w-28 h-28 rounded-full overflow-hidden mb-6 border-4 border-white dark:border-slate-700 shadow-xl">
                                    <img
                                        src={getMediaUrl(selectedTrainer.photo) || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedTrainer.name)}&background=0D8ABC&color=fff`}
                                        alt={selectedTrainer.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 dark:text-white text-center mb-2 leading-tight">
                                    {selectedTrainer.name}
                                </h3>
                                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] text-center bg-primary/10 px-4 py-1.5 rounded-full">
                                    {selectedTrainer.designation || "Master Instructor"}
                                </span>
                            </div>

                            {/* Right: Detailed Info */}
                            <div className="p-8 md:p-10 md:w-3/5 overflow-y-auto no-scrollbar flex-1 min-w-0">
                                <div className="mb-6">
                                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-4 flex items-center gap-2">
                                        <UserCircle size={14} className="text-primary" /> Professional Bio
                                    </h4>
                                    <div
                                        className="prose prose-sm dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 [&_*]:!bg-transparent [&_*]:!text-slate-700 dark:[&_*]:!text-slate-300 [&_*]:!font-sans [&_*]:!text-sm [&_*]:!whitespace-normal [&_*]:!break-words [&_*]:!max-w-full leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: selectedTrainer.bio || "No professional bio provided." }}
                                    />
                                </div>

                                {selectedTrainer.about && (
                                    <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 w-full">
                                        <h4 className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2">
                                            Summary
                                        </h4>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 italic leading-relaxed break-words">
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

