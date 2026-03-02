import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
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
    <div className="bg-white dark:bg-black text-slate-900 dark:text-slate-100 transition-colors duration-500">
      
      {/* --- HERO SECTION: Split Layout --- */}
      <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-primary"></span>
                <span className="text-primary font-bold uppercase tracking-widest text-xs">
                  Premium Service
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8">
                {data.title.split(" ").slice(0, -1).join(" ")} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                   {data.title.split(" ").slice(-1)}
                </span>
                <span className="text-primary">.</span>
              </h1>

              <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-10 max-w-lg">
                {data.subtitle}
              </p>

              <div className="flex flex-wrap gap-4">
                <a 
                  href="#request-form"
                  className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold hover:opacity-90 transition-all flex items-center gap-2"
                >
                  Start Now <ArrowRight size={18} />
                </a>
              </div>
            </motion.div>

            {/* Right: Image with Parallax */}
            <div className="relative h-[400px] lg:h-[600px] w-full rounded-[2rem] overflow-hidden group">
              <motion.div style={{ y: y1 }} className="absolute inset-0">
                <img 
                  src={data.image} 
                  alt={data.title} 
                  className="w-full h-[120%] object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* --- OVERVIEW & FEATURES: Bento Grid Style --- */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-6 lg:px-12">
          
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Description Block */}
            <div className="lg:col-span-4">
               <div className="sticky top-32">
                 <h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
                   <ArrowDownRight className="text-primary" />
                   The Strategy
                 </h3>
                 <p className="text-slate-600 dark:text-slate-300 leading-loose text-lg mb-8">
                   {data.description}
                 </p>
                 
                 <div className="p-6 bg-white dark:bg-black border border-slate-200 dark:border-slate-800 rounded-2xl">
                    <span className="block text-xs font-bold uppercase text-slate-400 mb-4 tracking-wider">Perfect For</span>
                    <ul className="space-y-3">
                      {data.whoIsItFor?.map((item: string) => (
                        <li key={item} className="flex items-center gap-3 text-sm font-medium">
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
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-8 bg-white dark:bg-black border border-slate-100 dark:border-slate-800 rounded-3xl hover:border-primary/50 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center mb-6 text-slate-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                      <CheckCircle2 size={20} />
                    </div>
                    <h4 className="text-lg font-bold mb-2">{feature}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Designed to give you a competitive edge in the modern market.
                    </p>
                  </motion.div>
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
      <section id="request-form" className="py-24 lg:py-32 relative bg-slate-900 dark:bg-primary/5">
        
        {/* Decorative BG */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col xl:flex-row gap-16">
            
            {/* Header */}
            <div className="xl:w-1/3">
              <h2 className="text-4xl lg:text-6xl font-bold text-white dark:text-white mb-6 tracking-tight">
                Ready to <br/> 
                <span className="text-primary">level up?</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8 max-w-sm">
                Fill out the details. We'll analyze your request and get back to you with a personalized strategy within 24 hours.
              </p>
            </div>

            {/* Form Container */}
            <div className="xl:w-2/3 bg-white dark:bg-slate-950 p-6 md:p-10 rounded-[2.5rem] shadow-2xl shadow-black/20">
               <ServiceRequestForm serviceType={data.serviceKey} />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default ServiceDetail;