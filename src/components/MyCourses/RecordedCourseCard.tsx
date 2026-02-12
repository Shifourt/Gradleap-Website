import React from "react";
import { Link } from "react-router-dom";
import { PlayCircle, Clock, BookOpen } from "lucide-react";
import { SmartImage } from "../SmartImage";

const RecordedCourseCard = ({ course }: any) => {
  // 🛡️ DATA UNPACKER
  const data = course.course || course; 
  const title = data.title || course.title || "Untitled Course";
  const thumbnail = data.thumbnail || data.image || course.thumbnail;
  const slug = data.slug || course.slug || data.id;

  // Progress Mock (Or fetch from 'course.progress' if available)
  const progress = course.progress || 0;

  return (
    <div className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all h-full">
      <div className="relative h-40 w-full overflow-hidden">
        <SmartImage src={thumbnail} alt={title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
        
        {/* Progress Bar Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800/50">
           <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2">
          {title}
        </h3>
        
        <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-6 mt-auto">
           <span className="flex items-center gap-1"><BookOpen size={12}/> {data.total_lessons || 0} Lessons</span>
           <span className="flex items-center gap-1"><Clock size={12}/> Self Paced</span>
        </div>

        <Link
          to={`/dashboard/courses/${slug}`}
          className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary dark:hover:bg-primary hover:text-white dark:hover:text-white transition-all"
        >
          <PlayCircle size={14} /> Continue Learning
        </Link>
      </div>
    </div>
  );
};

export default RecordedCourseCard;