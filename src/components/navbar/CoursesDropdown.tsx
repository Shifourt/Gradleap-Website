import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, BookOpen, Loader2, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCourses } from '../../api/courseService';
import DropdownItem from './DropdownItem';

interface CoursesDropdownProps {
  isActive: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const CoursesDropdown: React.FC<CoursesDropdownProps> = ({ 
  isActive, 
  onMouseEnter, 
  onMouseLeave 
}) => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses()
      .then(data => setCourses(data))
      .catch(err => console.error("Nav fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  const liveItems = courses.filter(c => c.course_type === "LIVE").slice(0, 4);
  const recordedItems = courses.filter(c => c.course_type === "RECORDED").slice(0, 4);

  return (
    <div 
      className="relative"
      onMouseEnter={onMouseEnter} 
      onMouseLeave={onMouseLeave}
    >
      {/* Trigger Button */}
      <button className="flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-primary transition-all duration-300">
        <span className="relative">
          Courses
          {isActive && (
            <motion.span 
              layoutId="underline" 
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" 
            />
          )}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-500 ${isActive ? 'rotate-180 text-primary' : ''}`} />
      </button>
      
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: 15, x: "-50%", scale: 0.95 }}
            animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
            exit={{ opacity: 0, y: 15, x: "-50%", scale: 0.95 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="absolute top-full left-1/2 mt-3 w-[720px] bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-[0_30px_100px_-20px_rgba(0,0,0,0.15)] z-[100]"
          >
            <div className="grid grid-cols-12">
              
              {/* LIVE SECTION */}
              <div className="col-span-6 p-8 bg-slate-50/50 dark:bg-slate-800/20 border-r border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex flex-col">
                    <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em] flex items-center gap-2 mb-1">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                      </span>
                      Live Interactive
                    </h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Real-time mentorship</p>
                  </div>
                  <Link to="/courses?type=LIVE" className="p-2 bg-white dark:bg-slate-800 rounded-full hover:text-primary transition-colors shadow-sm">
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div className="space-y-2">
                  {loading ? (
                    <div className="py-10 flex justify-center"><Loader2 className="animate-spin text-primary/30" /></div>
                  ) : liveItems.map(course => (
                    <DropdownItem key={course.id} to={`/courses/live/${course.slug}`}>
                      <div className="group flex flex-col py-2 px-1">
                        <span className="font-bold text-sm text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors line-clamp-1">{course.title}</span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{course.instructor_name || 'GradLeap Mentor'}</span>
                        </div>
                      </div>
                    </DropdownItem>
                  ))}
                </div>
              </div>

              {/* RECORDED SECTION */}
              <div className="col-span-6 p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex flex-col">
                    <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] flex items-center gap-2 mb-1">
                      <Zap size={12} fill="currentColor" />
                      Self-Paced
                    </h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Masterclasses & eBooks</p>
                  </div>
                  <Link to="/courses?type=RECORDED" className="p-2 bg-slate-50 dark:bg-slate-800 rounded-full hover:text-primary transition-colors">
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div className="space-y-2">
                  {loading ? (
                    <div className="py-10 flex justify-center"><Loader2 className="animate-spin text-primary/30" /></div>
                  ) : recordedItems.map(course => (
                    <DropdownItem key={course.id} to={`/courses/recorded/${course.slug}`}>
                       <div className="group flex flex-col py-2 px-1">
                        <span className="font-bold text-sm text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors line-clamp-1">{course.title}</span>
                        <span className="text-[9px] font-black text-primary/60 uppercase tracking-widest mt-1">{course.category?.name} Masterclass</span>
                      </div>
                    </DropdownItem>
                  ))}
                </div>
              </div>
            </div>

            {/* BOTTOM CTA STRIP */}
            <div className="p-6 bg-slate-900 dark:bg-white flex justify-between items-center border-t border-slate-800 dark:border-slate-100">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <BookOpen size={14} />
                  </div>
                  <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Explore All Specialized Programs</p>
               </div>
               <Link to="/courses" className="text-[10px] font-black text-white dark:text-slate-900 uppercase bg-primary hover:bg-blue-600 px-6 py-2.5 rounded-xl transition-all shadow-lg shadow-primary/20">
                 All Courses
               </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CoursesDropdown;