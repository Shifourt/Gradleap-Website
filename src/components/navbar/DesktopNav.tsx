import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Video, BookOpen, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';
import DropdownItem from './DropdownItem';
import ServicesMegaMenu from './ServicesMegaMenu';
import { recordedCourses, liveCourses } from '../../utils/courseHelpers';

interface DesktopNavProps {
  active: string | null;
  setActive: (value: string | null) => void;
}

const DesktopNav: React.FC<DesktopNavProps> = ({ active, setActive }) => {
  return (
    <nav className="hidden md:flex items-center gap-1 p-1 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-800">
      
      {/* --- HOME LINK --- */}
      <NavLink to={ROUTES.HOME} label="Home" />

      {/* --- COURSES DROPDOWN --- */}
      <div 
        className="relative"
        onMouseEnter={() => setActive('courses')} 
        onMouseLeave={() => setActive(null)}
      >
        <NavButton label="Courses" isActive={active === 'courses'} />
        
        <AnimatePresence>
          {active === 'courses' && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute top-full right-1/4 -translate-x-1/2 mt-2 w-[680px]
           bg-white/95 dark:bg-slate-900/90 backdrop-blur-4xl rounded-3xl
           border border-slate-200 dark:border-slate-800 overflow-hidden
           shadow-[0_20px_50px_rgba(0,0,0,0.2)] z-50"
            >
              <div className="grid grid-cols-12 divide-x divide-slate-200 dark:divide-slate-800">
                {/* LIVE COURSES */}
                <div className="col-span-6 p-8 bg-primary/5">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      Live Courses
                    </h4>
                    <Link to={ROUTES.LIVE_COURSES} className="text-xs font-medium hover:underline text-slate-500">View All</Link>
                  </div>

                  <div className="space-y-3">
                    {liveCourses.slice(0, 4).map(course => (
                      <DropdownItem key={course.id} to={ROUTES.LIVE_COURSE_DETAILS(course.slug)}>
                        <div className="group flex flex-col">
                          <span className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">{course.title}</span>
                          <span className="text-xs text-slate-500 line-clamp-1">Expert-led interactive training</span>
                        </div>
                      </DropdownItem>
                    ))}
                  </div>
                </div>

                {/* RECORDED COURSES */}
                <div className="col-span-6 p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      Recorded Courses
                    </h4>
                    <Link to={ROUTES.LIVE_COURSES} className="text-xs font-medium hover:underline text-slate-500">View All</Link>
                  </div>
                  <div className="space-y-3">
                    {recordedCourses.slice(0, 4).map(course => (
                      <DropdownItem key={course.id} to={ROUTES.COURSE_DETAILS(course.slug)}>
                         <div className="group flex flex-col">
                          <span className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">{course.title}</span>
                          <span className="text-xs text-slate-500 line-clamp-1">Learn at your own rhythm</span>
                        </div>
                      </DropdownItem>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --- SERVICES --- */}
      <div 
        className="relative"
        onMouseEnter={() => setActive('services')} 
        onMouseLeave={() => setActive(null)}
      >
        <NavButton label="Other Services" isActive={active === 'services'} />
        <AnimatePresence>
          {active === 'services' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: 10 }}
              className="z-50"
            >
              <ServicesMegaMenu onClose={() => setActive(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <NavLink to={ROUTES.EBOOKS} label="E-Books" />
    </nav>
  );
};

// --- HELPER COMPONENTS FOR CLEANER CODE ---

const NavLink = ({ to, label }: { to: string; label: string }) => (
  <Link
    to={to}
    className="relative px-5 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors"
  >
    {label}
  </Link>
);

const NavButton = ({ label, isActive }: { label: string; isActive: boolean }) => (
  <button className="flex items-center gap-1.5 px-5 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
    {label}
    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isActive ? 'rotate-180 text-primary' : ''}`} />
    {isActive && (
      <motion.div 
        layoutId="nav-glow" 
        className="absolute inset-0 bg-primary/5 dark:bg-primary/10 rounded-full -z-10" 
      />
    )}
  </button>
);

export default DesktopNav;