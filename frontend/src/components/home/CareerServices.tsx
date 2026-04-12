import React from 'react';
import { m } from 'framer-motion';
import { ROUTES } from '../../routes/routes';
import {
  FileText, Video, Globe2, ArrowRight,
  FileSearch, Sparkles, GraduationCap
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CareerServices = () => {
  const roadmapSteps = [
    {
      title: "Winning CV & SOP",
      description: "ATS-friendly narratives that grab HR attention.",
      icon: <FileText className="w-5 h-5" />,
      color: "text-blue-500",
      bg: "bg-blue-50 dark:bg-blue-900/20",
      accent: "bg-blue-500",
      link: ROUTES.CV_SERVICE,
      position: "above"
    },
    {
      title: "Portfolio Review",
      description: "Expert code audit for global standards.",
      icon: <FileSearch className="w-5 h-5" />,
      color: "text-purple-500",
      bg: "bg-purple-50 dark:bg-purple-900/20",
      accent: "bg-purple-500",
      link: ROUTES.PORTFOLIO_SERVICE,
      position: "below"
    },
    {
      title: "Video Resume",
      description: "Showcase your personality cinematic intros.",
      icon: <Video className="w-5 h-5" />,
      color: "text-rose-500",
      bg: "bg-rose-50 dark:bg-rose-900/20",
      accent: "bg-rose-500",
      link: ROUTES.VIDEO_RESUME_SERVICE,
      position: "above"
    },
    {
      title: "Global Placement",
      description: "Final leap to study abroad & dream jobs.",
      icon: <Globe2 className="w-5 h-5" />,
      color: "text-emerald-500",
      bg: "bg-emerald-50 dark:bg-emerald-900/20",
      accent: "bg-emerald-500",
      link: ROUTES.STUDY_ABROAD,
      position: "below"
    }
  ];

  return (
    <section className="py-24 px-4 bg-slate-50/30 dark:bg-slate-950/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Compact Header */}
        <div className="text-center mb-20">
          <m.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-black uppercase text-[9px] tracking-[0.2em] mb-4"
          >
            <Sparkles size={12} /> How GradLeap Works
          </m.div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
            Your Roadmap to <span className="text-primary">Success</span>
          </h2>
          <p className="text-slate-500 text-sm mt-3 font-medium">Follow these simple steps to transition into your dream career.</p>
        </div>

        {/* --- HORIZONTAL ROADMAP --- */}
        <div className="relative min-h-[500px] flex items-center justify-center">
          
          {/* SVG WAVE PATH */}
          <div className="absolute inset-0 px-10 hidden md:block">
            <svg 
              viewBox="0 0 1000 200" 
              fill="none" 
              className="w-full h-full opacity-20 dark:opacity-10 stroke-slate-300 dark:stroke-slate-700"
              style={{ strokeWidth: 4, strokeDasharray: "8 8" }}
            >
              <m.path 
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                d="M0,100 C150,100 250,20 400,100 C550,180 750,100 1000,100" 
                className="stroke-primary" 
                style={{ strokeWidth: 5, strokeDasharray: "none" }}
              />
              <path d="M0,100 C150,100 250,20 400,100 C550,180 750,100 1000,100" />
            </svg>
          </div>

          {/* MILESTONES CONTAINER */}
          <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 lg:gap-12 px-4">
            {roadmapSteps.map((step, index) => (
              <m.div
                key={index}
                initial={{ opacity: 0, y: step.position === 'above' ? -30 : 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`flex flex-col items-center ${step.position === 'above' ? 'md:mb-40' : 'md:mt-40'}`}
              >
                {/* Milestone Node (Point on the line) */}
                <div className="hidden md:block relative mb-6">
                   <div className={`w-10 h-10 rounded-full ${step.bg} border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-xl relative z-20`}>
                      <span className={`w-3 h-3 rounded-full ${step.accent} animate-pulse`} />
                   </div>
                   {/* Directional Arrow */}
                   <div className={`absolute left-1/2 -translate-x-1/2 w-0.5 h-16 bg-gradient-to-b from-primary to-transparent 
                      ${step.position === 'above' ? 'top-full' : 'bottom-full rotate-180'}`} 
                   />
                </div>

                {/* Information Card */}
                <div className="group bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none hover:border-primary transition-all duration-300 w-full max-w-[240px] relative">
                  
                  {/* Icon Badge */}
                  <div className={`w-10 h-10 rounded-xl ${step.bg} ${step.color} flex items-center justify-center mb-4 transition-transform group-hover:rotate-12`}>
                    {step.icon}
                  </div>

                  <h4 className="text-sm font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">
                    {step.title}
                  </h4>
                  <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 leading-relaxed mb-5">
                    {step.description}
                  </p>

                  <Link 
                    to={step.link}
                    className="flex items-center justify-between text-[10px] font-black uppercase text-primary tracking-widest group/link"
                  >
                    Details <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                  </Link>

                  {/* Step Float Number */}
                  <span className="absolute -bottom-4 -right-4 text-5xl font-black text-slate-50 dark:text-white/5 pointer-events-none group-hover:text-primary/10 transition-colors">
                    {index + 1}
                  </span>
                </div>
              </m.div>
            ))}
          </div>

        </div>

        {/* Final CTA */}
        <m.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-emerald-500/10 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
            <GraduationCap size={14} /> Ready for the leap?
          </div>
        </m.div>

      </div>
    </section>
  );
};

export default CareerServices;