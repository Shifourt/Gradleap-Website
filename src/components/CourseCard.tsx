import React from "react";
import { ArrowRight, BarChart, Video, PlayCircle, Globe, User } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SmartImage } from "./SmartImage"; // Ensure the path matches your project structure

const CourseCard = ({ course }: { course: any }) => {
  const isLive = course.course_type === "LIVE" || course.course_type === "RECORDED" ? course.course_type === "LIVE" : false;
  const courseUrl = isLive 
    ? `/courses/live/${course.slug}` 
    : `/courses/recorded/${course.slug}`;

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group flex flex-col h-full bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden border border-slate-100 dark:border-slate-800/50 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-500"
    >
      <Link to={courseUrl} className="absolute inset-0 z-10" aria-label={`View details for ${course.title}`} />
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
        {/* ENFORCED CONDITION: SmartImage with global 100KB limit */}
        <SmartImage
          src={course.thumbnail}
          alt={course.title}
          maxSizeKB={100}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1.5 text-[10px] font-black tracking-widest text-white bg-black/40 backdrop-blur-md rounded-xl uppercase border border-white/20">
            {course.category?.name}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white flex items-center gap-1.5 backdrop-blur-md border border-white/20 ${isLive ? "bg-rose-500/80" : "bg-primary/80"}`}>
            {isLive ? <Video size={12} /> : <PlayCircle size={12} />}
            {course.course_type}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <User size={14} className="text-primary" />
            <span className="text-xs font-bold text-slate-500">{course.instructor_name || "GradLeap Expert"}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 line-clamp-2 group-hover:text-primary transition-colors">
          {course.title}
        </h3>

        <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-slate-50 dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-400">
            <BarChart size={14} className="text-primary" />
            <span className="text-xs font-medium uppercase">{course.level}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Globe size={14} className="text-primary" />
            <span className="text-xs font-medium">{course.language}</span>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
          <div className="pl-3">
            <span className="block text-[8px] font-black uppercase tracking-widest text-slate-400">Tuition</span>
            <p className="text-lg font-black text-slate-900 dark:text-white">৳{course.discounted_price}</p>
          </div>
          <Link to={courseUrl} className="h-12 px-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-black uppercase flex items-center gap-2 hover:bg-primary hover:text-white transition-all">
            Explore <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;