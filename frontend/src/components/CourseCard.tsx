import React, { useMemo } from "react";
import { ArrowRight, BarChart, Video, PlayCircle, Globe, User, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { SmartImage } from "./SmartImage";
import { formatCurrency } from "../utils/format";

// ✅ Added enrolled properties to the props
const CourseCard = ({
  course,
  enrolledCourses = [],
  enrolledBatches = []
}: {
  key?: React.Key,
  course: any,
  enrolledCourses?: any[],
  enrolledBatches?: any[]
}) => {
  const isLive = course.course_type === "LIVE" || course.course_type === "RECORDED" ? course.course_type === "LIVE" : false;
  const courseUrl = isLive
    ? `/courses/live/${course.slug}`
    : `/courses/recorded/${course.slug}`;

  // 🛡️ OWNERSHIP CHECK: Dynamically checks if the course exists in the user's enrolled lists
  const isOwned = useMemo(() => {
    const targetId = String(course.id);
    if (isLive) {
      return Array.isArray(enrolledBatches) && enrolledBatches.some((item: any) =>
        String(item.batch?.course?.id) === targetId ||
        String(item.course?.id) === targetId ||
        item.batch?.course_title === course.title // Fallback check
      );
    } else {
      return Array.isArray(enrolledCourses) && enrolledCourses.some((item: any) =>
        String(item.course?.id) === targetId ||
        String(item.id) === targetId ||
        item.course?.title === course.title // Fallback check
      );
    }
  }, [course.id, course.title, isLive, enrolledBatches, enrolledCourses]);

  return (
    <m.div
      whileHover={{ y: -6 }}
      className="group relative flex flex-col h-full bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden border border-slate-100 dark:border-slate-800/60 shadow-sm hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.06)] transition-all duration-500"
    >
      {/* Invisible link for entire card */}
      <Link to={courseUrl} className="absolute inset-0 z-10" aria-label={`View ${course.title}`} />

      {/* 📸 Thumbnail Section */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <SmartImage
          src={course.thumbnail}
          alt={course.title}
          maxSizeKB={100}
          className={`w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 ${isOwned ? 'opacity-85 grayscale-[0.2]' : ''}`}
        />
        
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 text-[8px] font-black tracking-widest text-white bg-black/40 backdrop-blur-xl rounded-lg uppercase border border-white/10">
            {course.category?.name || "Learning"}
          </span>
        </div>

        {/* Dynamic Mode Badge Bottom-Right */}
        <div className="absolute bottom-4 right-4 z-20">
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl backdrop-blur-3xl border border-white/10 shadow-2xl transition-all duration-500
            ${isLive ? "bg-rose-500/90 text-white" : "bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white"}`}
          >
            {isLive ? (
              <>
                <div className="w-1 h-1 bg-white rounded-full animate-pulse shadow-[0_0_8px_white]" />
                <span className="text-[8px] font-black uppercase tracking-widest italic">Live</span>
              </>
            ) : (
              <>
                <PlayCircle size={12} className="text-blue-500" />
                <span className="text-[8px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300">Recorded</span>
              </>
            )}
          </div>
        </div>

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* 📝 Content Area */}
      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-700">
             <User size={10} className="text-slate-400" />
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 transition-colors">
            {course.instructor_name || "Academic Expert"}
          </span>
        </div>

        <h3 className="text-base font-black text-slate-900 dark:text-white mb-4 line-clamp-2 leading-snug transition-transform duration-500">
          {course.title}
        </h3>

        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-50 dark:border-slate-800/10">
          <div className="flex items-center gap-1.5 text-slate-400">
            <BarChart size={12} />
            <span className="text-[8px] font-black uppercase tracking-widest">{course.level}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <Globe size={12} />
            <span className="text-[8px] font-black uppercase tracking-widest">{course.language}</span>
          </div>
        </div>
      </div>

      {/* 💰 Footer Area */}
      <div className="px-6 pb-6 relative z-20">
        <div className={`flex items-center justify-between p-2 rounded-2xl transition-all duration-500
          ${isOwned 
            ? "bg-emerald-50 dark:bg-emerald-500/5 border border-emerald-500/20 shadow-sm" 
            : "bg-slate-50/80 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/50"}`}
        >
          <div className="pl-3">
            <span className="block text-[7px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">
              {isOwned ? "Your Access" : "Tuition"}
            </span>
            <div className={`text-base font-black tracking-tighter flex items-center gap-1.5
              ${isOwned ? "text-emerald-500" : "text-slate-900 dark:text-white"}`}
            >
              {isOwned ? (
                <span className="flex items-center gap-1.5 text-xs">Purchased <CheckCircle2 size={12} /></span>
              ) : (
                <>
                  <span className="text-xl">{formatCurrency(course.is_discounted ? (course.discounted_price || course.price) : course.price)}</span>
                  {course.is_discounted && (
                    <span className="text-[10px] text-slate-300 line-through">
                      {formatCurrency(course.price)}
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          <div className={`relative h-10 w-10 flex items-center justify-center rounded-xl transition-all duration-500 pointer-events-none shadow-sm
            ${isOwned
              ? "bg-emerald-500 text-white shadow-emerald-500/20"
              : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 group-hover:bg-blue-600 group-hover:text-white"}`}
          >
             {isOwned ? <PlayCircle size={18} /> : <ArrowRight size={16} />}
          </div>
        </div>
      </div>
    </m.div>
  );
};

export default CourseCard;