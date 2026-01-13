import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import * as LucideIcons from "lucide-react";

import ServiceHero from "../../components/career/ServiceHero";
import ServiceRequestForm from "../../components/career/ServiceRequestForm";
import { SERVICES_DATA } from "../../utils/constants";

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const data = useMemo(() => SERVICES_DATA[slug || ""], [slug]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  if (!data) return null;

  const MainIcon =
    (LucideIcons as any)[data.icon] || LucideIcons.HelpCircle;

  return (
    <div className="relative bg-white dark:bg-[#020617] transition-colors overflow-hidden pt-10">

      {/* Background Accents */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -top-32 -left-32 w-[50%] h-[50%] bg-primary/10 blur-[140px] rounded-full" />
        <div className="absolute top-1/3 -right-32 w-[40%] h-[40%] bg-blue-500/10 blur-[140px] rounded-full" />
      </div>

      {/* Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* HERO */}
      <div className="relative z-10">
        <ServiceHero
          title={data.title}
          subtitle={
            <span className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              {data.subtitle}
            </span>
          }
        />
      </div>

      <div className="mx-auto px-6 lg:px-8 relative z-20">

        {/* DESCRIPTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mb-32"
        >
          <div className="bg-white/5 dark:bg-slate-900/40 backdrop-blur-2xl p-10 md:p-16 rounded-[3rem] border border-white/10 dark:border-slate-800 shadow-2xl text-center">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-10 border border-primary/20">
              <LucideIcons.Sparkles size={14} className="text-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                Premium Strategy
              </span>
            </div>

            <p className="text-xl md:text-4xl font-semibold text-slate-800 dark:text-slate-100 tracking-tight leading-[1.25]">
              <span className="block mb-4 text-sm uppercase tracking-[0.3em] text-primary/70">
                What we do
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-primary to-purple-500">
                {data.description}
              </span>
            </p>
          </div>
        </motion.div>

        {/* FEATURES */}
        <div className="mb-40">
          <div className="flex flex-col items-center mb-16">
            <span className="text-primary font-black text-[9px] uppercase tracking-[0.4em] mb-4">
              Deliverables
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight dark:text-white text-center">
              What’s included in this brief
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.features.map((feature: string, idx: number) => (
              <div
                key={feature}
                className="group relative p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800/40 hover:border-primary/40 hover:-translate-y-1 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center mb-6 text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                  <LucideIcons.Check size={20} />
                </div>

                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                  {feature}
                </p>

                <div className="absolute top-4 right-6 text-[40px] font-black opacity-[0.03] pointer-events-none">
                  0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PROCESS */}
        {data.extraGrid && (
          <div className="mb-40 p-10 lg:p-24 rounded-[4rem] bg-slate-900 dark:bg-slate-800/40 border border-white/5 relative overflow-hidden">
            <div className="relative z-10 grid lg:grid-cols-12 gap-16">
              
              <div className="lg:col-span-4 space-y-6">
                <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">
                  The Process
                </span>
                <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-none text-white">
                  <span className="opacity-40 italic">The</span> Craft
                  <span className="text-primary">.</span>
                </h2>
                <p className="text-slate-400 text-base leading-relaxed max-w-sm">
                  A refined, strategic workflow designed to elevate clarity,
                  positioning, and long-term impact.
                </p>
              </div>

              <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
                {data.extraGrid.map((item: any) => (
                  <div
                    key={item.title}
                    className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all"
                  >
                    <h4 className="text-lg font-bold mb-3 text-white tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FORM */}
        <div
          id="request-form"
          className="max-w-5xl mx-auto py-24 border-t border-slate-100 dark:border-slate-800/50"
        >
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            <div className="lg:w-1/3 sticky top-32">
              <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 leading-tight">
                Let’s build something
                <span className="block text-primary">
                  remarkable.
                </span>
              </h2>
              <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-xs">
                Share a few details and our team will respond with clarity,
                strategy, and next steps within 24 hours.
              </p>
            </div>

            <div className="lg:w-2/3 w-full lg:p-12 rounded-[3rem]">
              <ServiceRequestForm serviceType={data.serviceKey} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
