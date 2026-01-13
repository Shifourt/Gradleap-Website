import React from 'react';
import { motion } from 'framer-motion';
import { 
  Microscope, FileText, BarChart, PenTool, 
  BookOpen, Search, Layers, CheckCircle2, 
  Sparkles, ScrollText, ArrowRight 
} from 'lucide-react';
import { ROUTES } from '../../routes/routes';
import { Link } from 'react-router-dom';

const ResearchPage = () => {
  // Service Categories
  const services = [
    { 
      title: "Thesis Guidance", 
      icon: <BookOpen className="w-10 h-10" />, 
      desc: "End-to-end mentorship for Bachelor's & Master's dissertations.",
      color: "from-emerald-600/20" 
    },
    { 
      title: "Journal Publication", 
      icon: <ScrollText className="w-10 h-10" />, 
      desc: "Assistance with IEEE, Scopus, & Web of Science indexing.",
      color: "from-blue-600/20" 
    },
    { 
      title: "Data Analysis", 
      icon: <BarChart className="w-10 h-10" />, 
      desc: "Expert help with SPSS, Python, MATLAB, and R Studio.",
      color: "from-purple-600/20" 
    },
    { 
      title: "Review Papers", 
      icon: <Search className="w-10 h-10" />, 
      desc: "Systematic Literature Reviews (SLR) and meta-analysis.",
      color: "from-pink-600/20" 
    },
    { 
      title: "Proofreading", 
      icon: <PenTool className="w-10 h-10" />, 
      desc: "Academic editing to remove plagiarism and fix grammar.",
      color: "from-orange-600/20" 
    },
    { 
      title: "Grant Writing", 
      icon: <Layers className="w-10 h-10" />, 
      desc: "Proposals that secure funding for your research projects.",
      color: "from-cyan-600/20" 
    },
  ];

  // The Research Lifecycle Steps
  const steps = [
    {
      id: "01",
      title: "Topic Selection",
      desc: "Identifying novel, high-impact gaps in current literature.",
      icon: Sparkles
    },
    {
      id: "02",
      title: "Methodology",
      desc: "Designing robust experiments and survey frameworks.",
      icon: Microscope
    },
    {
      id: "03",
      title: "Analysis & Draft",
      desc: "Crunching data and crafting the narrative with academic rigor.",
      icon: FileText
    },
    {
      id: "04",
      title: "Peer Review",
      desc: "Navigating reviewer comments until final acceptance.",
      icon: CheckCircle2
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-950 selection:bg-primary/20">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-slate-900 pt-32 pb-40 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] opacity-50" />
          <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] opacity-50" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-400 text-xs font-black uppercase tracking-widest">Research Wing</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-[0.95]">
              Publish or <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-primary to-cyan-400">
                Perish? We Help.
              </span>
            </h1>
            
            <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-lg leading-relaxed font-medium">
              From topic selection to Scopus indexing. We turn your raw data into high-impact publications and accepted theses.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link to={ROUTES.CONSULTANCY} className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-slate-950 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all shadow-xl shadow-white/5">
                Start Researching <Microscope size={20} />
              </Link>
              
              <div className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
                 <div className="text-3xl font-black text-white">50+</div>
                 <span className="text-xs font-bold text-slate-400 leading-tight">Papers<br/>Published</span>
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
                 src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80" 
                 alt="Scientific Research" 
                 className="rounded-[2.5rem] w-full aspect-[4/5] object-cover opacity-80"
               />
               <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
               
               <motion.div 
                 animate={{ y: [0, -12, 0] }}
                 transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                 className="absolute bottom-10 right-10 left-10 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl flex items-center gap-4 border border-white/10"
               >
                 <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white">
                   <CheckCircle2 size={24} />
                 </div>
                 <div>
                   <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Latest Acceptance</p>
                   <p className="text-slate-900 dark:text-white font-black">IEEE Access (Impact Factor 3.9)</p>
                 </div>
               </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="py-32 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Academic Solutions</h2>
            <div className="h-1.5 w-20 bg-emerald-500 mx-auto rounded-full" />
            <p className="mt-6 text-slate-500 max-w-2xl mx-auto">
                Whether you are a struggling undergraduate or a PhD candidate, our lab provides the tools you need.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 flex flex-col items-start group cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
                
                <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-900 dark:text-white mb-8 relative z-10 group-hover:bg-white group-hover:text-primary transition-colors">
                    {item.icon}
                </div>
                
                <h3 className="text-xl font-black text-slate-900 dark:text-white relative z-10 mb-3">{item.title}</h3>
                <p className="text-sm font-medium text-slate-500 relative z-10 leading-relaxed">
                    {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS SECTION ================= */}
      <section className="bg-slate-900 py-32 px-6 relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">The Research Lifecycle</h2>
              <p className="text-slate-400 font-medium text-lg leading-relaxed">
                Publishing isn't luck; it's a structured process. We guide you through every milestone.
              </p>
            </div>
            <Link to={ROUTES.CONSULTANCY} className="px-8 py-4 border border-white/10 rounded-2xl text-white font-bold hover:bg-emerald-500 hover:border-emerald-500 transition-all">
              Book Research Session
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 hover:border-emerald-500/50 transition-colors group"
              >
                <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 mb-8 group-hover:bg-emerald-500 group-hover:text-white transition-all">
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

      {/* ================= CTA SECTION ================= */}
      <section className="py-32 px-6 bg-white dark:bg-slate-950">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Animated Background Pulse */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent animate-pulse" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">Your Name. <br/>Indexed Globally.</h2>
            <p className="text-slate-400 mb-12 max-w-xl mx-auto text-lg font-medium">
              Don't let your research gather dust. Let's get it published in Q1/Q2 journals.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to={ROUTES.CONSULTANCY} className="px-10 py-5 bg-emerald-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform shadow-xl hover:shadow-emerald-500/20">
                Submit Your Abstract
              </Link>
              <button className="px-10 py-5 bg-white/5 border border-white/10 backdrop-blur-md text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                View Past Papers <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default ResearchPage;