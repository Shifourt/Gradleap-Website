import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { SERVICES_DATA } from "../../utils/constants";

const Services: React.FC = () => {
  // Transform the object into an array for mapping
  const services = Object.entries(SERVICES_DATA).map(([slug, details]) => ({
    slug,
    ...details,
  }));

  return (
    <div className="relative bg-white dark:bg-[#020617] transition-colors min-h-screen overflow-hidden pt-24 pb-40">
      
      {/* Background Accents - Matching your Detail Page */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-blue-500/5 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* HEADER SECTION */}
        <header className="max-w-3xl mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-8 border border-primary/20"
          >
            <LucideIcons.Layers size={14} className="text-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
              Our Expertise
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8"
          >
            Solutions for the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-primary to-purple-500">
              Modern Career.
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl"
          >
            We combine strategic positioning with high-end design to help you 
            stand out in the world's most competitive markets.
          </motion.p>
        </header>

        {/* SERVICES GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const IconComponent = (LucideIcons as any)[service.icon] || LucideIcons.Briefcase;
            
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link 
                  to={`/services/${service.slug}`}
                  className="group relative flex flex-col h-full p-8 lg:p-10 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800/40 hover:border-primary/40 transition-all duration-500 overflow-hidden"
                >
                  {/* Decorative Gradient Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center mb-8 text-primary shadow-sm group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      <IconComponent size={28} />
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                      {service.title}
                    </h3>
                    
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8 line-clamp-3">
                      {service.subtitle}
                    </p>

                    <div className="mt-auto flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                      Explore Service 
                      <LucideIcons.ArrowRight size={16} />
                    </div>
                  </div>

                  {/* Ghost Numbering */}
                  <div className="absolute -bottom-4 -right-2 text-[100px] font-black opacity-[0.03] dark:opacity-[0.05] pointer-events-none group-hover:opacity-[0.08] transition-opacity">
                    {idx + 1}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;