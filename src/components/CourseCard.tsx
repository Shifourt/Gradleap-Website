import React from "react";
import {
  Clock,
  Star,
  ArrowRight,
  BarChart,
  Video,
  PlayCircle,
  Globe
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Course } from "../utils/types";

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const courseUrl = course.isLive
    ? `/courses/live-courses/${course.slug}`
    : `/courses/recorded/${course.slug}`;

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group flex flex-col h-full bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden border border-slate-100 dark:border-slate-800/50 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-500"
    >
      {/* --- THUMBNAIL SECTION --- */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-60" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1.5 text-[10px] font-black tracking-widest text-white bg-white/20 backdrop-blur-md rounded-xl uppercase border border-white/20">
            {course.category}
          </span>
        </div>

        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white flex items-center gap-1.5 backdrop-blur-md border border-white/20
            ${course.isLive ? "bg-rose-500/80" : "bg-primary/80"}`}>
            {course.isLive ? <Video size={12} strokeWidth={3} /> : <PlayCircle size={12} strokeWidth={3} />}
            {course.isLive ? "Live" : "Masterclass"}
          </span>
        </div>

        {/* Floating Level Badge */}
        {course.level && (
          <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 px-3 py-1.5 rounded-xl shadow-sm">
             <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
                <BarChart size={12} className="text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-tight">{course.level}</span>
             </div>
          </div>
        )}
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="flex flex-col flex-grow p-6">
        
        {/* Instructor & Rating Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
               <Globe size={12} />
            </div>
            <span className="text-xs font-bold text-slate-500 tracking-tight">
              {course.instructor}
            </span>
          </div>
          
          <div className="flex items-center gap-1 text-amber-500 bg-amber-50 dark:bg-amber-500/10 px-2 py-1 rounded-lg">
            <Star size={10} fill="currentColor" />
            <span className="text-[11px] font-black">{course.rating}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
          {course.title}
        </h3>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-slate-50 dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-400">
            <Clock size={14} className="text-slate-300" />
            <span className="text-xs font-medium">{course.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Globe size={14} className="text-slate-300" />
            <span className="text-xs font-medium">{course.language}</span>
          </div>
        </div>
      </div>

      {/* --- FOOTER SECTION --- */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
          <div className="pl-3">
            <span className="block text-[8px] font-black uppercase tracking-[0.2em] text-slate-400">Tuition</span>
            <p className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              ${course.price}
            </p>
          </div>

          <Link
            to={courseUrl}
            className="h-12 px-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 group/btn hover:bg-primary hover:text-white transition-all duration-300"
          >
            Explore
            <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;