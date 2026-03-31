import React from 'react';
import { m } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export const CorporateHero = () => {
  return (
    <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-slate-50 rounded-bl-[10rem] -z-10" />
      <div className="absolute top-1/4 left-10 w-24 h-24 bg-primary/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <m.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest">Empowering Enterprises</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-[1.05] text-slate-900 mb-8">
              Upskill Your Team with <br />
              <span className="text-primary">AI-Powered</span>, Industry-Focused <br />
              Corporate Training
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-xl mb-10">
              Transform your workforce with bespoke training programs designed by industry veterans. 
              From cutting-edge AI integration to executive leadership, we bridge the skill gap 
              for modern organizations.
            </p>

            <div className="flex flex-wrap gap-4">
              <m.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-primary text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 flex items-center gap-3 transition-all hover:bg-slate-900"
              >
                Book a Callback <ArrowRight size={18} />
              </m.button>
              
              <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <Play size={16} fill="currentColor" />
                </div>
                See How It Works
              </button>
            </div>
          </m.div>

          {/* Right Content - Visual Representation */}
          <m.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200">
               <img 
                 src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
                 alt="Corporate Professional Training" 
                 className="w-full aspect-[4/5] lg:aspect-square object-cover"
               />
            </div>
            
            {/* Float Cards (Decorative/Informative) */}
            <m.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-12 bottom-20 z-20 p-6 bg-white rounded-3xl shadow-2xl border border-slate-50 hidden lg:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <span className="font-black text-lg">98%</span>
                </div>
                <div>
                  <p className="text-xs font-black text-slate-900 uppercase">Success Rate</p>
                  <p className="text-[10px] text-slate-500">In Skill Transformation</p>
                </div>
              </div>
            </m.div>

            <div className="absolute -right-8 -top-8 w-48 h-48 bg-primary/5 rounded-full blur-3xl -z-10" />
          </m.div>
        </div>
      </div>
    </section>
  );
};
