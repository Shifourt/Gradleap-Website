import React from "react";
import { Clock, Star, Users, ArrowRight, BarChart } from "lucide-react";
import { Link } from "react-router-dom";
// Adjust the import path according to your project structure
import { LiveClass } from "../utils/types"; 

interface LiveClassCardProps {
  liveClass: LiveClass;
}

export const LiveCourseCard: React.FC<LiveClassCardProps> = ({ liveClass }) => {
  return (
    <div className="group flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-300">
      
      {/* 1. IMAGE SECTION */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={liveClass.image}
          alt={liveClass.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Overlay Badge: Category */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs font-bold text-white bg-slate-900/60 backdrop-blur-md rounded-full uppercase tracking-wider border border-white/10">
            {liveClass.category}
          </span>
        </div>

        {/* Overlay Badge: Level */}
        <div className="absolute bottom-3 left-3">
           <span className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-white bg-black/50 backdrop-blur-sm rounded-md">
            <BarChart className="w-3 h-3 text-primary" />
            {liveClass.level}
           </span>
        </div>
      </div>

      {/* 2. CONTENT SECTION */}
      <div className="flex flex-col flex-grow p-5">
        
        {/* Rating & Enrollment */}
        <div className="flex items-center justify-between mb-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1 text-amber-500 font-bold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{liveClass.rating}</span>
            <span className="text-slate-400 font-normal ml-1">(120 reviews)</span>
          </div>
          <div className="flex items-center gap-1">
             {liveClass.enrolled && (
               <span className="text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-100 dark:bg-emerald-900/30 px-2 py-0.5 rounded text-[10px]">
                 Enrolled
               </span>
             )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
          {liveClass.title}
        </h3>

        {/* Instructor */}
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          by <span className="font-medium text-slate-700 dark:text-slate-300">{liveClass.instructor}</span>
        </p>

        {/* Meta Info Row */}
        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {liveClass.duration}
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            English
          </div>
        </div>
      </div>

      {/* 3. FOOTER / ACTION */}
      <div className="p-4 bg-slate-50 dark:bg-slate-950/50 flex items-center justify-between border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-col">
          <span className="text-xs text-slate-500">Price</span>
          <span className="text-xl font-bold text-slate-900 dark:text-white">
            ${liveClass.price}
          </span>
        </div>

        <Link
          to={`/courses/live-courses/${liveClass.slug}`}
          className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold rounded-lg flex items-center gap-2 hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-all shadow-sm"
        >
          Details
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};