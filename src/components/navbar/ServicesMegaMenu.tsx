import React from 'react';
import { motion } from 'framer-motion';
import {
  Video,
  Globe,
  FileText,
  Briefcase,
  PenTool,
  Library,
  ArrowRight,
  Sparkles,
  ChevronRight,
  UserRoundCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
// Adjust path to where routes.ts is located
import { ROUTES } from '../../routes/routes'; 

const ServicesMegaMenu = ({ onClose }: { onClose: () => void }) => {
  const itemVars = {
    hidden: { opacity: 0, y: 5 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15, x: "-50%", scale: 0.95 }}
      animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
      exit={{ opacity: 0, y: 15, x: "-50%", scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full left-1/2 w-[880px]
                 bg-white dark:bg-slate-900 
                 rounded-[2.5rem] border border-slate-100 dark:border-slate-800
                 overflow-hidden shadow-[0_30px_100px_-20px_rgba(0,0,0,0.15)] z-[100]"
    >
      <div className="grid grid-cols-12 divide-x divide-slate-100 dark:divide-slate-800">

        {/* 1. ACADEMIC & RESEARCH */}
        <div className="col-span-4 p-8 bg-slate-50/50 dark:bg-slate-800/20">
          <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
            <Globe className="w-3.5 h-3.5" />
            Academic Hub
          </h4>

          <div className="space-y-4">
            {[
              { title: 'Study Abroad', desc: 'Global education guidance', to: ROUTES.STUDY_ABROAD },
              { title: 'Research Lab', desc: 'Thesis & Paper assistance', to: ROUTES.RESEARCH },
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVars} initial="hidden" animate="visible" transition={{ delay: idx * 0.05 }}>
                <Link to={item.to} onClick={onClose} className="group block">
                  <div className="p-5 rounded-[1.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 group-hover:border-primary group-hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] transition-all duration-300">
                    <div className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-primary transition-colors flex items-center justify-between">
                      {item.title}
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-primary" />
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mt-1">{item.desc}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. CAREER SUPPORT */}
        <div className="col-span-4 p-8">
          <h4 className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5 text-primary" />
            Career Suite
          </h4>

          <div className="grid gap-2">
            {[
              { label: 'CV / Resume', to: ROUTES.CV_SERVICE, icon: UserRoundCheck },
              { label: 'Professional Cover Letter', to: ROUTES.COVER_LETTER_SERVICE, icon: FileText },
              { label: 'SOP Writing', to: ROUTES.SOP_SERVICE, icon: PenTool },
              { label: 'Video Resume', to: ROUTES.VIDEO_RESUME_SERVICE, icon: Video },
              { label: 'Portfolio Build', to: ROUTES.PORTFOLIO_SERVICE, icon: Library },
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVars} initial="hidden" animate="visible" transition={{ delay: idx * 0.05 }}>
                <Link
                  to={item.to}
                  onClick={onClose}
                  className="flex items-center gap-4 px-4 py-3 rounded-2xl text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-all group"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <item.icon className="w-4 h-4" />
                  </div>
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. PREMIUM CTA SECTION */}
        <div className="col-span-4 p-8 bg-slate-50/30 dark:bg-slate-800/10 flex flex-col">
          <div className="flex-1">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 border border-primary/10">
              <Sparkles className="w-6 h-6 text-primary animate-pulse" />
            </div>
            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-3 tracking-tighter uppercase">
              Expert Mentorship
            </h4>
            <p className="text-xs font-medium text-slate-500 leading-relaxed mb-8">
              Skip the guesswork. Book a session with industry leaders and map your global career.
            </p>
            
            <div className="space-y-3 mb-8">
               <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  <div className="w-1 h-1 rounded-full bg-primary" /> 1-on-1 Guidance
               </div>
               <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  <div className="w-1 h-1 rounded-full bg-primary" /> Interview Prep
               </div>
            </div>
          </div>

          <Link
            to={ROUTES.CONSULTANCY}
            onClick={onClose}
            className="group relative w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-center rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] overflow-hidden transition-all hover:bg-primary hover:text-white"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Book a Session
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ServicesMegaMenu;