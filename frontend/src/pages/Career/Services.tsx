import React from "react";
import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { 
  ArrowRight, 
  Layers,
} from 'lucide-react';
import { SERVICES_DATA } from "../../utils/constants";

const Services: React.FC = () => {
  // Transform the object into an array for mapping
  const services = Object.entries(SERVICES_DATA).map(([slug, details]) => ({
    slug,
    ...details,
  }));

  return (
    <div className="relative bg-white dark:bg-slate-950 transition-colors min-h-screen overflow-hidden pt-16 pb-24">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* HEADER SECTION */}
        <header className="max-w-3xl mb-12">
          <m.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-primary text-white rounded-lg mb-6 shadow-sm"
          >
            <span className="text-[10px] font-black uppercase tracking-widest leading-none">
              Professional Services
            </span>
          </m.div>
          
          <m.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-6"
          >
            Solutions for the <br />
            <span className="text-primary">Modern Career.</span>
          </m.h1>
          
          <m.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl"
          >
            Strategic positioning and professional design to help you stand out in competitive markets.
          </m.p>
        </header>

        {/* SERVICES GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            
            return (
              <m.div
                key={service.slug}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link 
                  to={`/services/${service.slug}`}
                  className="group relative flex flex-col h-full p-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl hover:bg-white dark:hover:bg-slate-800 hover:border-primary/50 transition-all duration-300 shadow-sm"
                >
                  <div className="relative z-10">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">
                      {service.title}
                    </h3>
                    
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-6 line-clamp-2">
                      {service.subtitle}
                    </p>

                    <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest">
                      Details <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </m.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;