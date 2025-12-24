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
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';

const ServicesMegaMenu = ({ onClose }: { onClose: () => void }) => {
  // Animation Variants
  const containerVars = {
    hidden: { opacity: 0, y: 15, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.3, 
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.05 
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <motion.div
      variants={containerVars}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="absolute top-full mt-2 right-1/4 -translate-x-1/4 w-[750px]
                 bg-white/95 dark:bg-slate-950/90 backdrop-blur-2xl
                 rounded-[2rem] border border-slate-200/50 dark:border-slate-800/50
                 overflow-hidden shadow-[0_30px_80px_-15px_rgba(0,0,0,0.3)] z-50"
    >
      <div className="grid grid-cols-12 divide-x divide-slate-200/50 dark:divide-slate-800/50">

        {/* 1. ACADEMIC & RESEARCH */}
        <div className="col-span-4 p-8 bg-slate-50/50 dark:bg-slate-900/30">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <Globe className="w-3.5 h-3.5" />
            Academic Hub
          </h4>

          <div className="space-y-4">
            {[
              { title: 'Study Abroad', desc: 'Global education guidance', to: ROUTES.STUDY_ABROAD },
              { title: 'Research Lab', desc: 'Thesis & Paper assistance', to: ROUTES.RESEARCH },
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVars}>
                <Link to={item.to} onClick={onClose} className="group block">
                  <div className="p-4 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 group-hover:border-primary/50 group-hover:shadow-lg transition-all duration-300">
                    <div className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors flex items-center justify-between">
                      {item.title}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{item.desc}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. CAREER SUPPORT (STAGGERED LIST) */}
        <div className="col-span-4 p-8">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5" />
            Career Suite
          </h4>

          <ul className="space-y-2">
            {[
              { label: 'CV / Resume', to: ROUTES.CV_SERVICE, icon: FileText },
              { label: 'SOP Writing', to: ROUTES.SOP_SERVICE, icon: PenTool },
              { label: 'Video Resume', to: ROUTES.VIDEO_RESUME_SERVICE, icon: Video },
              { label: 'Portfolio Build', to: ROUTES.PORTFOLIO_SERVICE, icon: Library },
            ].map((item, idx) => (
              <motion.li key={idx} variants={itemVars}>
                <Link
                  to={item.to}
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-primary/5 hover:text-primary transition-all group"
                >
                  <item.icon className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* 3. PREMIUM CTA SECTION */}
        <div className="col-span-4 p-8 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 flex flex-col">
          <div className="flex-1">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Expert Mentorship
            </h4>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              Skip the guesswork. Book a session with industry leaders and map your career.
            </p>
          </div>

          <Link
            to={ROUTES.CONSULTANCY}
            onClick={onClose}
            className="group relative w-full py-4 bg-primary text-white text-center rounded-xl font-bold overflow-hidden transition-all hover:shadow-[0_10px_30px_rgba(var(--primary-rgb),0.3)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Book a Session
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ServicesMegaMenu;