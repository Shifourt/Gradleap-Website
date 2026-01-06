import React from 'react';
import { motion } from 'framer-motion';
import { 
  Plane, FileText, Video, Briefcase, 
  Globe2, GraduationCap, Sparkles, 
  ArrowUpRight, Zap, Target 
} from 'lucide-react';

const BentoGrid = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs font-black uppercase tracking-widest mb-6"
          >
            <Sparkles size={14} className="text-primary" /> Beyond Education
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter"
          >
            More than just Code. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-primary to-purple-600">
              We build Careers.
            </span>
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-6 h-auto md:h-[650px]"
        >
          
          {/* 1. STUDY ABROAD - Massive Feature */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="md:col-span-7 md:row-span-2 relative rounded-[2.5rem] overflow-hidden bg-slate-900 text-white p-10 flex flex-col justify-between group shadow-2xl border border-slate-800"
          >
            {/* Animated Globe Decor */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute -top-20 -right-20 p-8 opacity-10 group-hover:opacity-30 group-hover:scale-110 transition-all duration-700 pointer-events-none"
            >
              <Globe2 size={400} />
            </motion.div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/40">
                    <Plane className="w-6 h-6 text-white" />
                </div>
                <span className="text-blue-400 font-black text-xs uppercase tracking-widest">Global Opportunities</span>
              </div>
              <h3 className="text-4xl md:text-5xl font-black mb-6 leading-[1.1]">Study Abroad <br/><span className="text-blue-500">Guidance</span></h3>
              <p className="text-slate-400 text-lg max-w-sm leading-relaxed mb-8">
                From university selection to visa approval. We've helped <span className="text-white font-bold">500+ students</span> land in top global universities.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-4">
               {['Visa Assistance', 'SOP Writing', 'University Selection'].map(tag => (
                 <span key={tag} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold backdrop-blur-md">
                   {tag}
                 </span>
               ))}
            </div>

            <button className="relative z-10 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black text-sm w-fit mt-10 flex items-center gap-3 transition-all shadow-xl shadow-blue-600/20 group-hover:shadow-blue-600/40">
              Consult an Expert <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </motion.div>

          {/* 2. CV & SOP - Floating Icon Style */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="md:col-span-5 md:row-span-1 bg-gradient-to-br from-purple-600 to-indigo-700 p-8 rounded-[2.5rem] flex flex-col justify-between group relative overflow-hidden shadow-xl"
          >
            <Zap className="absolute -right-4 -top-4 w-32 h-32 text-white/10 rotate-12 group-hover:rotate-45 transition-transform duration-700" />
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white mb-6">
                <FileText className="w-6 h-6" />
              </div>
              <h4 className="font-black text-2xl text-white mb-2">Winning CVs & SOPs</h4>
              <p className="text-purple-100 text-sm font-medium leading-relaxed opacity-80">
                ATS-friendly resumes and storytelling SOPs that get you shortlisted in elite firms.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-white text-xs font-bold cursor-pointer group-hover:underline">
                Build Mine Now <ArrowUpRight size={14} />
            </div>
          </motion.div>

          {/* 3. VIDEO RESUME - Modern/Vibrant */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="md:col-span-2 md:row-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-[2.5rem] flex flex-col justify-between shadow-sm hover:shadow-2xl transition-all group"
          >
            <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center text-pink-600 mb-6 group-hover:scale-110 transition-transform">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-black text-xl text-slate-900 dark:text-white mb-2">Video Resumes</h4>
              <p className="text-xs text-slate-500 font-medium">Stand out with scripts that convert.</p>
            </div>
          </motion.div>

          {/* 4. PORTFOLIO REVIEW - Tech Focused */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="md:col-span-3 md:row-span-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-[2.5rem] relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-primary/20 transition-colors" />
            <div className="flex flex-col h-full justify-between">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-primary" />
                <span className="text-[10px] font-black uppercase text-slate-400">Code Audit</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white leading-tight">
                Dev Portfolio <br/>Review
              </h3>
              <div className="mt-4 flex -space-x-2">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                     <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Expert" />
                   </div>
                 ))}
                 <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-primary flex items-center justify-center text-[10px] text-white font-bold">
                   +12
                 </div>
              </div>
            </div>
            <Briefcase className="absolute -bottom-4 -right-4 w-24 h-24 text-slate-100 dark:text-slate-800 rotate-[-15deg] group-hover:rotate-0 transition-transform duration-500" />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default BentoGrid;