import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, ArrowRight, Star, Globe, 
  MapPin, GraduationCap, ShieldCheck, 
  Zap, Compass, Languages, Plane 
} from 'lucide-react';
import { ROUTES } from '../routes/routes';

const StudyAbroadPage = () => {
  const countries = [
    { name: "Australia", flag: "🇦🇺", color: "from-blue-600/20" },
    { name: "United Kingdom", flag: "🇬🇧", color: "from-indigo-600/20" },
    { name: "Malaysia", flag: "🇲🇾", color: "from-purple-600/20" },
    { name: "Canada", flag: "🇨🇦", color: "from-blue-400/20" },
    { name: "USA", flag: "🇺🇸", color: "from-blue-700/20" },
    { name: "China", flag: "🇨🇳", color: "from-blue-700/20" },
    { name: "Europe", flag: "🇪🇺", sub: "Ireland, Germany", color: "from-indigo-500/20" },
  ];

  const steps = [
    {
      id: "01",
      title: "Goal Mapping",
      desc: "Deep analysis of your profile to match with global ranking universities.",
      icon: Compass
    },
    {
      id: "02",
      title: "IELTS Mastery",
      desc: "Structured preparation with Band 8+ mentors for guaranteed results.",
      icon: Languages
    },
    {
      id: "03",
      title: "Storytelling SOPs",
      desc: "Crafting narratives that highlight your unique strengths to admission boards.",
      icon: Zap
    },
    {
      id: "04",
      title: "Visa Success",
      desc: "Comprehensive mock interviews and flawless document preparation.",
      icon: ShieldCheck
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-950 selection:bg-primary/20">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-slate-900 pt-32 pb-40 px-4 overflow-hidden">
        {/* GradLeap Signature Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-50" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-blue-400 text-xs font-black uppercase tracking-widest">Global Admissions 2026</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-[0.95]">
              The World <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-primary to-purple-400">
                Is Your Campus.
              </span>
            </h1>
            
            <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-lg leading-relaxed font-medium">
              GradLeap connects you with 500+ global universities. From IELTS to Visa, we handle the complexity while you build your future.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-slate-950 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-xl shadow-white/5">
                Get Free Consultation <Plane size={20} className="rotate-45" />
              </button>
              
              <div className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
                 <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-8 h-8 rounded-full border-2 border-slate-900" alt="alumni" />
                    ))}
                 </div>
                 <span className="text-xs font-bold text-white">500+ Visa Success</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image / Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="relative z-10 bg-slate-800/50 p-4 rounded-[3rem] border border-white/10 backdrop-blur-md shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80" 
                 alt="GradLeap Abroad" 
                 className="rounded-[2.5rem] w-full aspect-[4/5] object-cover"
               />
               <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
               
               <motion.div 
                 animate={{ y: [0, -12, 0] }}
                 transition={{ duration: 4, repeat: Infinity }}
                 className="absolute bottom-10 left-10 right-10 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl flex items-center gap-4 border border-white/10"
               >
                 <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white">
                   <Globe size={24} className="animate-spin-slow" />
                 </div>
                 <div>
                   <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Recent Success</p>
                   <p className="text-slate-900 dark:text-white font-black">Monash University, Australia</p>
                 </div>
               </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= COUNTRIES ================= */}
      <section className="py-32 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Preferred Destinations</h2>
            <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {countries.map((country, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white dark:bg-slate-900 p-12 rounded-[3rem] border border-slate-200 dark:border-slate-800 flex flex-col items-center text-center group cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${country.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className="text-7xl mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500">{country.flag}</div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white relative z-10 mb-2">{country.name}</h3>
                {country.sub && (
                  <p className="text-xs font-bold text-slate-400 relative z-10 uppercase tracking-widest">{country.sub}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS (THE GRADLEAP WAY) ================= */}
      <section className="bg-slate-900 py-32 px-6 relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">The GradLeap Way</h2>
              <p className="text-slate-400 font-medium text-lg leading-relaxed">
                A streamlined, tech-enabled approach to overseas education. We don't just fill forms; we build careers.
              </p>
            </div>
            <button className="px-8 py-4 border border-white/10 rounded-2xl text-white font-bold hover:bg-white hover:text-slate-900 transition-all">
              Download Roadmap PDF
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 hover:border-primary/50 transition-colors group"
              >
                <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <step.icon size={28} />
                </div>
                <span className="text-slate-700 font-black text-4xl block mb-2">{step.id}</span>
                <h3 className="text-xl font-bold text-white mb-4 leading-tight">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CALL TO ACTION ================= */}
      <section className="py-32 px-6 bg-white dark:bg-slate-950">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-blue-500/20"
        >
          {/* Animated Background Pulse */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent animate-pulse" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">Your Global Future <br/>Starts Today.</h2>
            <p className="text-blue-100 mb-12 max-w-xl mx-auto text-lg font-medium opacity-90">
              Join the 2026 intake. Our experts are ready to map out your journey from Dhaka to the world.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform shadow-xl">
                Book Free Consultation
              </button>
              <button className="px-10 py-5 bg-blue-500/20 border border-white/30 backdrop-blur-md text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-500/30 transition-all">
                IELTS Roadmap
              </button>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default StudyAbroadPage;