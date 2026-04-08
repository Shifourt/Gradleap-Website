import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { m, useScroll, useTransform } from "framer-motion";
import { 
  ArrowRight, 
  CheckCircle2, 
  ArrowDownRight,
  Layers,
  Star
} from 'lucide-react';

// Adjust imports based on your folder structure
import ServiceRequestForm from "../../components/career/ServiceRequestForm"; 
import { SERVICES_DATA } from "../../utils/constants";

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const data = useMemo(() => SERVICES_DATA[slug || ""], [slug]);
  
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]); // Parallax effect for image

  if (!data) return <div className="min-h-screen flex items-center justify-center">Service not found</div>;

  return (
    <div className="bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      
      {/* --- HERO SECTION: Split Layout --- */}
      <section className="relative pt-16 pb-12 lg:pt-20 lg:pb-16 overflow-hidden bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Text Content */}
            <m.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary text-white rounded-lg mb-6 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                  Tailored Service
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-6">
                {data.title}
              </h1>

              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-lg">
                {data.subtitle}
              </p>

              <div className="flex flex-wrap gap-3">
                <a 
                  href="#request-form"
                  className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all hover:bg-black dark:hover:bg-slate-100"
                >
                  Start Inquiry <ArrowRight size={16} />
                </a>
              </div>
            </m.div>

            {/* Right: Image */}
            <div className="relative h-[300px] lg:h-[400px] w-full rounded-3xl overflow-hidden group">
              <img 
                src={data.image} 
                alt={data.title} 
                className="w-full h-full object-cover transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- OVERVIEW & FEATURES: Bento Grid Style --- */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-6 lg:px-12">
          
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Description Block */}
            <div className="lg:col-span-4">
               <div className="sticky top-24">
                 <h3 className="text-2xl font-black mb-6 tracking-tight text-slate-900 dark:text-white">
                   The Strategy
                 </h3>
                 <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-base mb-8">
                   {data.description}
                 </p>
                 
                 <div className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
                    <span className="block text-[10px] font-black uppercase text-slate-400 mb-4 tracking-widest">Perfect For</span>
                    <ul className="space-y-3">
                      {data.whoIsItFor?.map((item: string) => (
                        <li key={item} className="flex items-center gap-3 text-sm font-bold text-slate-700 dark:text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                 </div>
               </div>
            </div>

            {/* Features Grid */}
            <div className="lg:col-span-8">
              <div className="grid md:grid-cols-2 gap-4">
                {data.features.map((feature: string, idx: number) => (
                  <m.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-6 bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-2xl group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                      <CheckCircle2 size={16} />
                    </div>
                    <h4 className="text-base font-black mb-2 text-slate-900 dark:text-white">{feature}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Optimized for industry standards and professional excellence.
                    </p>
                  </m.div>
                ))}
              </div>

              {/* Optional Extra Grid (For Portfolio/Video) */}
              {data.extraGrid && (
                <div className="mt-4 pt-12 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="font-bold text-xl mb-6">What we cover</h4>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {data.extraGrid.map((item: any) => (
                      <div key={item.title} className="p-6 bg-slate-100 dark:bg-slate-800/40 rounded-2xl">
                        <Layers size={20} className="mb-4 text-primary" />
                        <h5 className="font-bold text-sm mb-1">{item.title}</h5>
                        <p className="text-xs text-slate-500">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA & FORM SECTION: High Contrast --- */}
      <section id="request-form" className="py-16 lg:py-20 bg-slate-900 dark:bg-slate-950/80 relative">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Header */}
            <div>
              <h2 className="text-3xl lg:text-5xl font-black text-white mb-6 tracking-tight">
                Ready to <br/> 
                <span className="text-primary">Level Up?</span>
              </h2>
              <p className="text-slate-400 text-base leading-relaxed mb-8 max-w-sm">
                Get a personalized strategy within 24 hours. Analyze, optimize, and succeed.
              </p>
            </div>

            {/* Form Container */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800">
               <div className="mb-6">
                 <h3 className="text-xl font-black text-slate-900 dark:text-white">Request Consultation</h3>
                 <p className="text-xs text-slate-400 dark:text-slate-500">Professional assistance at your doorstep.</p>
               </div>
               <ServiceRequestForm serviceType={data.serviceKey} />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default ServiceDetail;