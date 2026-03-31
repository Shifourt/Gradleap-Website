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
      whileHover={{ y: -8 }}
      className="group relative flex flex-col h-full bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden border border-slate-100 dark:border-slate-800/50 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-500"
    >
      {/* 🔗 This invisible link covers the entire card to make it clickable */}
      <Link to={courseUrl} className="absolute inset-0 z-10" aria-label={`View details for ${course.title}`} />

      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <SmartImage
          src={course.thumbnail}
          alt={course.title}
          maxSizeKB={100}
          className={`w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 ${isOwned ? 'opacity-90' : ''}`}
        />

        <div className="absolute bottom-4 left-4 flex gap-2 z-20">
          <span className="px-3 py-1.5 text-[10px] font-black tracking-widest text-white bg-black/40 backdrop-blur-md rounded-xl uppercase border border-white/20">
            {course.category?.name}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 z-20">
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

      {/* FOOTER: Z-20 keeps it above the full-card link visually, but pointer-events-none lets the click pass through */}
      <div className="px-6 pb-6 relative z-20 pointer-events-none">
        <div className={`flex items-center justify-between p-2 rounded-2xl transition-colors ${isOwned ? "bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-500/20" : "bg-slate-50 dark:bg-slate-800/50"
          }`}>
          <div className="pl-3">
            <span className="block text-[8px] font-black uppercase tracking-widest text-slate-400">
              {isOwned ? "Enrollment Status" : "Tuition"}
            </span>
            <div className={`text-lg font-black tracking-tight flex items-baseline gap-2 ${isOwned ? "text-emerald-500" : "text-slate-900 dark:text-white"}`}>
              {isOwned ? (
                <span>Purchased</span>
              ) : (
                <>
                  <span>{formatCurrency(course.is_discounted ? (course.discounted_price || course.price) : course.price)}</span>
                  {((course.is_discounted || course.discounted_price) && course.price && course.discounted_price !== course.price) ? (
                    <span className="text-[10px] text-slate-400 line-through font-bold">
                      {formatCurrency(course.price)}
                    </span>
                  ) : null}
                </>
              )}
            </div>
          </div>

          <div className={`h-12 px-6 rounded-xl text-xs font-black uppercase flex items-center gap-2 transition-all shadow-sm ${isOwned
            ? "bg-emerald-500 text-white shadow-emerald-500/30"
            : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 group-hover:bg-primary group-hover:text-white"
            }`}>
            {isOwned ? "Continue" : "Explore"}
            {isOwned ? <CheckCircle2 size={16} /> : <ArrowRight size={14} />}
          </div>
        </div>
      </div>
    </m.div>
  );
};

export default CourseCard;