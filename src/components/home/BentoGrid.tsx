import { motion } from 'framer-motion';
import { Plane, FileText, Video, Briefcase, Globe2, GraduationCap } from 'lucide-react';

const BentoGrid = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
            More than just Code. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              We build Careers.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          
          {/* 1. STUDY ABROAD (Large Box) */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden bg-blue-600 text-white p-8 flex flex-col justify-between group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
              <Globe2 size={200} />
            </div>
            <div className="relative z-10">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-medium">Flagship Service</span>
              <h3 className="text-4xl font-bold mt-4">Study Abroad <br/>Guidance</h3>
              <p className="mt-4 text-blue-100 max-w-xs">
                From university selection to visa approval. We've helped 500+ students land in top global universities.
              </p>
            </div>
            <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold w-fit mt-8 flex items-center gap-2 hover:gap-4 transition-all">
              Start Your Journey <Plane className="w-5 h-5" />
            </button>
          </motion.div>

          {/* 2. CV & SOP (Medium Box) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-1 md:row-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl flex flex-col justify-center items-center text-center shadow-sm hover:shadow-xl transition-all"
          >
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-600 mb-4">
              <FileText />
            </div>
            <h4 className="font-bold text-lg dark:text-white">Winning CVs & SOPs</h4>
            <p className="text-sm text-slate-500 mt-2">ATS-friendly resumes that get you shortlisted.</p>
          </motion.div>

          {/* 3. VIDEO RESUME (Medium Box) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-1 md:row-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl flex flex-col justify-center items-center text-center shadow-sm hover:shadow-xl transition-all"
          >
            <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center text-pink-600 mb-4">
              <Video />
            </div>
            <h4 className="font-bold text-lg dark:text-white">Video Resumes</h4>
            <p className="text-sm text-slate-500 mt-2">Stand out with professional scripts and editing.</p>
          </motion.div>

          {/* 4. PORTFOLIO BUILDING (Wide Box) */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 md:row-span-1 bg-slate-900 dark:bg-slate-800 text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between relative overflow-hidden"
          >
             <div className="z-10 text-center sm:text-left">
               <h3 className="text-2xl font-bold">Dev Portfolio Review</h3>
               <p className="text-slate-400 mt-2 text-sm">Get your GitHub and Personal Site reviewed by Senior Engineers.</p>
             </div>
             <div className="mt-6 sm:mt-0 z-10">
                <button className="px-6 py-2 border border-slate-600 rounded-lg hover:bg-white hover:text-black transition-colors">
                  Check Now
                </button>
             </div>
             {/* Decor */}
             <Briefcase className="absolute -bottom-4 -right-4 w-32 h-32 text-slate-800 dark:text-slate-700/50 rotate-[-15deg]" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BentoGrid;