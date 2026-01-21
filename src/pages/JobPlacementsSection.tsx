import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, Building2, Quote, ExternalLink } from 'lucide-react';
import { students, JobPlacementcategories } from '../utils/constants';


const JobPlacementSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredStudents = activeCategory === "All" 
    ? students 
    : students.filter(student => student.category === activeCategory);

  return (
    <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Decorative background text */}
      <div className="absolute top-10 left-10 text-[10rem] font-black text-slate-500/5 select-none pointer-events-none hidden lg:block">
        SUCCESS
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* --- Header --- */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4"
          >
            <Briefcase size={14} /> Career Milestone
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
            Our Graduates <span className="text-primary underline decoration-primary/20">Work At</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            From local startups to global tech giants, our alumni are making waves across the industry.
          </p>
        </div>

        {/* --- Filter Tabs --- */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {JobPlacementcategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border ${
                activeCategory === cat 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* --- Success Grid --- */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredStudents.map((student) => (
              <motion.div
                layout
                key={student.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }}
                className="group relative flex flex-col h-full bg-slate-50 dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                {/* Top Section / Gradient Header */}
                <div className="h-20 bg-gradient-to-br from-primary/10 to-transparent group-hover:from-primary/20 transition-colors" />

                <div className="px-6 pb-8 -mt-10 flex flex-col items-center flex-grow">
                  {/* Profile Pic Container */}
                  <div className="relative mb-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl group-hover:rotate-3 transition-transform duration-300">
                      <img 
                        src={student.image} 
                        alt={student.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-primary text-white p-1.5 rounded-lg shadow-lg">
                      <ExternalLink size={12} />
                    </div>
                  </div>

                  {/* Identity */}
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                      {student.name}
                    </h3>
                   {/*  <div className="flex items-center justify-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-tighter">
                      <GraduationCap size={14} className="text-primary" />
                      {student.batch} • {student.category}
                    </div> */}
                  </div>

                  {/* Company Info Card */}
                  <div className="mt-auto w-full p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 shadow-sm group-hover:shadow-md transition-all">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-700">
                          <img 
                            src={student.companyLogo} 
                            alt={student.company} 
                            className="w-6 h-6 object-contain"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Hired By</span>
                          <span className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                            {student.company}
                          </span>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                           <Building2 size={12} className="text-primary" />
                           {student.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Overlay for Hover */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Quote className="text-primary/20 w-8 h-8" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State Handle */}
        {filteredStudents.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 flex flex-col items-center gap-4"
          >
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-400">
              <Briefcase size={32} />
            </div>
            <p className="text-slate-500 font-bold">No placements found for this category yet.</p>
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default JobPlacementSection;