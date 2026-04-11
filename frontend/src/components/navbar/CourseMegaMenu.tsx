import React, { useState, useEffect } from 'react';
import { m } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Radio, Video, Star, Clock, ArrowRight } from 'lucide-react';
import { getCourses, getLatestCourses } from '../../api/courseService';
import { getMediaUrl } from '../../utils/mediaUrl';

interface Course {
  id: number | string;
  title: string;
  slug: string;
  course_type: 'LIVE' | 'RECORDED';
  thumbnail?: string;
  instructor_name?: string;
}

interface CourseMegaMenuProps {
  onClose: () => void;
}

const CourseMegaMenu: React.FC<CourseMegaMenuProps> = ({ onClose }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [latestCourses, setLatestCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getCourses(), getLatestCourses()])
      .then(([all, latest]) => {
        setCourses(all || []);
        setLatestCourses(latest || []);
      })
      .catch((err) => console.error("Course Nav fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  const liveCourses = courses.filter(c => c.course_type === 'LIVE').slice(0, 4);
  const recordedCourses = courses.filter(c => c.course_type === 'RECORDED').slice(0, 4);
  const popularCourses = courses.slice(0, 2);

  return (
    <m.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.1, ease: "easeOut" }}
      className="fixed left-0 right-0 top-[65px] w-full bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60 shadow-2xl z-50 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-8 py-10">
        <div className="grid grid-cols-12 gap-10">
          
          <div className="col-span-3 space-y-10">
            <MenuCategory 
              title="Live Interactive" 
              icon={<Radio className="w-4 h-4 text-rose-500 animate-pulse" />}
              courses={liveCourses}
              type="live"
              onClose={onClose}
              loading={loading}
            />
            <MenuCategory 
              title="Masterclasses" 
              icon={<Video className="w-4 h-4 text-blue-500" />}
              courses={recordedCourses}
              type="recorded"
              onClose={onClose}
              loading={loading}
            />
          </div>

          <div className="col-span-5 border-l border-slate-100 dark:border-slate-800/50 pl-10">
            <h3 className="font-black text-slate-900 dark:text-white text-[10px] uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
               <Star size={14} className="text-amber-400 fill-amber-400" /> Popular Picks
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {loading ? <LoadingPlaceholder count={2} /> : popularCourses.map(course => (
                <FeaturedCourseCard key={course.id} course={course} onClose={onClose} badge="Bestseller" />
              ))}
            </div>
          </div>

          <div className="col-span-4 border-l border-slate-100 dark:border-slate-800/50 pl-10">
            <h3 className="font-black text-slate-900 dark:text-white text-[10px] uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
               <Clock size={14} className="text-emerald-500" /> Brand New
            </h3>
            <div className="grid grid-cols-1 gap-4">
               {loading ? <LoadingPlaceholder count={2} /> : latestCourses.slice(0, 2).map(course => (
                <FeaturedCourseCard key={course.id} course={course} onClose={onClose} badge="New" variant="compact" />
              ))}
            </div>
            <Link 
              to="/shop?type=courses" 
              onClick={onClose}
              className="mt-6 flex items-center justify-center gap-2 py-3 border border-slate-200 dark:border-slate-800 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-primary hover:border-primary/30 transition-all group"
            >
              Explore Full Shop <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </m.div>
  );
};

const MenuCategory = ({ title, icon, courses, type, onClose, loading }: any) => (
  <div className="space-y-4">
    <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
      {icon}
      <h3 className="font-black text-slate-900 dark:text-white text-[10px] uppercase tracking-[0.2em]">{title}</h3>
    </div>
    <div className="flex flex-col gap-3">
      {loading ? [1,2,3].map(i => <div key={i} className="h-3 w-3/4 bg-slate-100 dark:bg-slate-900 rounded animate-pulse" />) : 
       courses.length > 0 ? courses.map((c: any) => (
        <Link 
          key={c.id} 
          to={`/courses/${type}/${c.slug}`} 
          onClick={onClose}
          className="text-[13px] font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors line-clamp-1 flex items-center gap-2 group"
        >
          <div className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-primary transition-colors" />
          {c.title}
        </Link>
      )) : <span className="text-[10px] text-slate-400 italic font-medium">Coming soon</span>}
    </div>
  </div>
);

const FeaturedCourseCard = ({ course, onClose, badge, variant = "full" }: any) => (
  <Link 
    to={`/courses/${course.course_type.toLowerCase()}/${course.slug}`}
    onClick={onClose}
    className="group flex gap-4 p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
  >
    <div className={`relative shrink-0 ${variant === 'full' ? 'w-24 h-16' : 'w-16 h-12'} overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800`}>
      <img src={getMediaUrl(course.thumbnail)} alt={course.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <div className={`absolute top-1 left-1 px-1.5 py-0.5 rounded-md text-[7px] font-black uppercase tracking-widest text-white shadow-lg ${badge === 'New' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}>
        {badge}
      </div>
    </div>
    <div className="flex-1 min-w-0 flex flex-col justify-center">
      <h4 className="text-[11px] font-black text-slate-900 dark:text-white leading-tight line-clamp-1 mb-1 group-hover:text-primary transition-colors">{course.title}</h4>
      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter truncate opacity-70">By {course.instructor_name || "GradLeap Expert"}</p>
    </div>
  </Link>
);

const LoadingPlaceholder = ({ count }: { count: number }) => (
  <div className="space-y-3">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="h-16 w-full bg-slate-50 dark:bg-slate-900 rounded-2xl animate-pulse" />
    ))}
  </div>
);

export default CourseMegaMenu;
