import React, { useState, useEffect } from 'react';
import { m } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, GraduationCap, Briefcase } from 'lucide-react';
import { ROUTES } from '../../routes/routes';

interface ExploreMegaMenuProps {
  onClose: () => void;
}

const ExploreMegaMenu: React.FC<ExploreMegaMenuProps> = ({ onClose }) => {
  return (
    <m.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.1, ease: "easeOut" }}
      className="
        fixed left-0 right-0 top-[65px]
        w-full bg-white/95 dark:bg-slate-950/95 
        backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60
        shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]
        z-50 overflow-hidden
      "
    >
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* COLUMN 1: ACADEMIC HUB */}
          <MenuColumn title="Academic Hub" icon={<GraduationCap className="w-4 h-4 text-blue-500" />}>
            <MenuLink to={ROUTES.STUDY_ABROAD} onClose={onClose}>Study Abroad Guidance</MenuLink>
            <MenuLink to={ROUTES.RESEARCH} onClose={onClose}>Research & Publication</MenuLink>
            <MenuLink to={ROUTES.EBOOKS} onClose={onClose}>Digital Library & Books</MenuLink>
            <MenuLink to={ROUTES.CONSULTANCY} onClose={onClose}>Academic Counseling</MenuLink>
            <ViewAllLink to={ROUTES.HOME} label="All Academic Services" onClose={onClose} />
          </MenuColumn>

          {/* COLUMN 2: CAREER SUITE */}
          <MenuColumn title="Career Suite" icon={<Briefcase className="w-3.5 h-3.5 text-emerald-500" />}>
            <MenuLink to={ROUTES.CV_SERVICE} onClose={onClose}>Professional CV Writing</MenuLink>
            <MenuLink to={ROUTES.SOP_SERVICE} onClose={onClose}>SOP & Personal Statements</MenuLink>
            <MenuLink to={ROUTES.JOBPLACEMENT} onClose={onClose}>Corporate Job Placement</MenuLink>
            <MenuLink to={ROUTES.CONSULTANCY} onClose={onClose}>Career Path Coaching</MenuLink>
            <ViewAllLink to={ROUTES.HOME} label="All Career Services" onClose={onClose} />
          </MenuColumn>

          {/* COLUMN 3: FEATURED RESOURCES */}
          <MenuColumn title="Featured Resources" icon={<Sparkles className="w-3.5 h-3.5 text-purple-500" />}>
             <div className="flex flex-col gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 group/card hover:border-purple-500/30 transition-all">
                  <span className="text-[8px] font-black uppercase text-purple-500 tracking-[0.2em] mb-1 block">New Release</span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-1 group-hover/card:text-purple-500 transition-colors">Higher Study Roadmap</h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed mb-3">Download our 2024 guide for international students.</p>
                  <Link to={ROUTES.EBOOKS} onClick={onClose} className="text-[9px] font-black uppercase tracking-widest text-slate-900 dark:text-white flex items-center gap-1 group/btn">
                    Get Guide <ArrowRight className="w-2.5 h-2.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
             </div>
          </MenuColumn>

          {/* COLUMN 4: CONSULTATION CTA */}
          <div className="flex flex-col justify-center">
            <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white relative overflow-hidden group shadow-2xl shadow-blue-500/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />
              
              <div className="relative z-10">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-5 h-5 text-white fill-white" />
                </div>
                <h3 className="text-xl font-black tracking-tighter mb-2 italic uppercase">Need Expert <span className="text-blue-200">Advice?</span></h3>
                <p className="text-[11px] text-blue-100 font-medium leading-relaxed mb-8 opacity-80">
                  Book a private session with our senior consultants to map out your global future.
                </p>
                <Link
                  to={ROUTES.CONSULTANCY}
                  onClick={onClose}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-white text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-50 transition-all shadow-xl active:scale-95"
                >
                  Book My Session
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </m.div>
  );
};

const MenuColumn = ({ title, children, icon }: { title: string; children: React.ReactNode; icon: React.ReactNode }) => (
  <div className="flex flex-col gap-6">
    <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
      {icon}
      <h3 className="font-black text-slate-900 dark:text-white text-[10px] uppercase tracking-[0.2em]">
        {title}
      </h3>
    </div>
    <div className="flex flex-col gap-3.5">
      {children}
    </div>
  </div>
);

const MenuLink = ({ to, children, onClose }: { key?: React.Key, to: string; children: React.ReactNode, onClose: () => void }) => (
  <Link
    to={to}
    onClick={onClose}
    className="group flex items-center gap-2 text-[13px] font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
  >
    <div className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-blue-500 transition-colors" />
    <span className="line-clamp-1">{children}</span>
  </Link>
);

const ViewAllLink = ({ to, label = "View all", onClose }: { to: string, label?: string, onClose: () => void }) => (
  <Link
    to={to}
    onClick={onClose}
    className="group inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-600 hover:text-emerald-700 mt-2 transition-all"
  >
    {label} <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
  </Link>
);

export default ExploreMegaMenu;
