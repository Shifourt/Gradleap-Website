import React from 'react';
import { motion } from 'framer-motion';
import { User, Globe, BarChart, Star, CheckCircle } from 'lucide-react';
import { Course } from '@/src/utils/types';

interface CourseHeaderProps {
  course: Course;
}

const CourseHeader: React.FC<CourseHeaderProps> = ({ course }) => {
  return (
    <div className="bg-slate-950 relative overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-52 border-b border-white/5">
      {/* Cinematic Background Elements */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/20 blur-[140px] rounded-full pointer-events-none opacity-60" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="lg:w-2/3"
        >
          {/* Status Tags */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="px-4 py-1.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-white font-black uppercase text-[10px] tracking-[0.2em]">
              {course.category?.name || "Premium Course"}
            </span>
            {course.course_type === 'LIVE' && (
              <span className="px-4 py-1.5 rounded-xl bg-rose-500 text-white font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-2 shadow-lg shadow-rose-500/20">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" /> Live Mentorship
              </span>
            )}
            <div className="flex items-center gap-1.5 text-yellow-500 ml-2">
              <Star size={14} fill="currentColor" />
              <span className="text-xs font-black text-white">4.9 Rating</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 tracking-tighter leading-[1] capitalize">
            {course.title}
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl font-medium mb-10 leading-relaxed max-w-2xl">
            {course.short_description}
          </p>
          
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-y-6 gap-x-10 text-[11px] font-black text-slate-300 uppercase tracking-widest">
            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-colors group-hover:border-primary/50">
                <User size={16} className="text-primary" />
              </div>
              <span className="text-white">Mentor: {course.instructor_name || "Shahriar Jahan Rafi"}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Globe size={18} className="text-primary"/> {course.language}
            </div>
            
            <div className="flex items-center gap-2">
              <BarChart size={18} className="text-primary"/> {course.level}
            </div>

            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle size={18} /> Verified Curriculum
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CourseHeader;