// components/CourseHeader.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { User, Globe, BarChart } from 'lucide-react';
import { Course } from '@/src/utils/types';

interface CourseHeaderProps {
  course: Course;
}

const CourseHeader: React.FC<CourseHeaderProps> = ({ course }) => {
  return (
    <div className="bg-slate-900 relative overflow-hidden py-20 md:py-28">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-0" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:w-2/3"
        >
          {/* Tags */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-black uppercase text-[10px] tracking-[0.2em]">
              {course.category?.name}
            </span>
            {course.course_type === 'LIVE' && (
              <span className="px-4 py-1.5 rounded-full bg-rose-600 text-white font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-1.5 animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full" /> Live Class
              </span>
            )}
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-[1.1]">
            {course.title}
          </h1>
          
          <p className="text-slate-400 text-lg font-medium mb-8 line-clamp-2 max-w-2xl whitespace-pre-line">
            {course.short_description}
          </p>
          
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-sm font-bold text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                <User size={14} className="text-primary" />
              </div>
              <span className="text-slate-200">Mentor: {course.instructor_name || "Shahriar Jahan Rafi"}</span>
            </div>
            <div className="flex items-center gap-2 uppercase tracking-widest text-[11px]">
              <Globe size={16} className="text-primary"/> {course.language}
            </div>
            <div className="flex items-center gap-2 uppercase tracking-widest text-[11px]">
              <BarChart size={16} className="text-primary"/> {course.level}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CourseHeader;