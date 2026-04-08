import React from 'react';
import { m } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export const CorporateHero = () => {
  return (
    <section className="relative pt-16 pb-12 lg:pt-20 lg:pb-16 overflow-hidden bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary text-white rounded-lg mb-6 shadow-sm">
              <span className="text-[10px] font-black uppercase tracking-widest leading-none">Corporate Solutions</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 dark:text-white mb-6">
              <span className="text-primary">Gradleap</span> <br /> for Business Growth
            </h1>

            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mb-8">
              Transform your workforce with bespoke training programs designed by industry veterans.
              Bridging the skill gap with AI-powered, measurable results.
            </p>

            <div className="flex flex-wrap gap-3">
              <m.button
                onClick={() => document.getElementById('book-callback')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 bg-slate-900 dark:bg-primary text-white rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all hover:bg-black dark:hover:bg-primary/90"
              >
                Inquiry Now <ArrowRight size={16} />
              </m.button>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
};
