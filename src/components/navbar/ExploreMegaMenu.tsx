import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Loader2, ArrowRight, Sparkles, Zap, GraduationCap, Briefcase } from 'lucide-react';
import { ROUTES } from '../../routes/routes';
import { getCourses } from '../../api/courseService';

interface Course {
  id: number | string;
  title: string;
  slug: string;
  course_type: 'LIVE' | 'RECORDED';
}

interface ExploreMegaMenuProps {
  onClose: () => void;
}

const ExploreMegaMenu: React.FC<ExploreMegaMenuProps> = ({ onClose }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses()
      .then((data) => setCourses(data))
      .catch((err) => console.error("Nav fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  const liveCourses = courses.filter(c => c.course_type === 'LIVE').slice(0, 5);
  const recordedCourses = courses.filter(c => c.course_type === 'RECORDED').slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.1, ease: "easeOut" }}
      className="
        fixed left-0 right-0 top-[65px]
        w-full bg-white/95 dark:bg-slate-950/95 
        backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60
        shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]
        z-50 overflow-hidden
      "
    >
      {/* Decorative Grid Background (Matches your Hero) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* COLUMN 1: LIVE */}
          <MenuColumn title="Live Interactive" icon={<Zap className="w-3.5 h-3.5 text-amber-500" />}>
            {loading ? (
               <div className="py-4"><Loader2 className="w-5 h-5 animate-spin text-blue-600" /></div>
            ) : liveCourses.length > 0 ? (
              liveCourses.map((course) => (
                <MenuLink key={course.id} to={`/courses/live/${course.slug}`} onClose={onClose}>
                  {course.title}
                </MenuLink>
              ))
            ) : (
              <span className="text-[11px] font-medium text-slate-400 italic">No live courses scheduled.</span>
            )}
            <ViewAllLink to="/courses?type=LIVE" onClose={onClose} />
          </MenuColumn>

          {/* COLUMN 2: RECORDED */}
          <MenuColumn title="Masterclasses" icon={<Sparkles className="w-3.5 h-3.5 text-purple-500" />}>
            {loading ? (
               <div className="py-4"><Loader2 className="w-5 h-5 animate-spin text-blue-600" /></div>
            ) : recordedCourses.length > 0 ? (
              recordedCourses.map((course) => (
                <MenuLink key={course.id} to={`/courses/recorded/${course.slug}`} onClose={onClose}>
                  {course.title}
                </MenuLink>
              ))
            ) : (
              <span className="text-[11px] font-medium text-slate-400 italic">Coming soon.</span>
            )}
            <ViewAllLink to="/courses?type=RECORDED" onClose={onClose} />
          </MenuColumn>

          {/* COLUMN 3: ACADEMIC */}
          <MenuColumn title="Academic Hub" icon={<GraduationCap className="w-4 h-4 text-blue-500" />}>
            <MenuLink to={ROUTES.STUDY_ABROAD} onClose={onClose}>Study Abroad Guidance</MenuLink>
            <MenuLink to={ROUTES.RESEARCH} onClose={onClose}>Research & Publication</MenuLink>
            <MenuLink to={ROUTES.EBOOKS} onClose={onClose}>Books</MenuLink>
            <ViewAllLink to={ROUTES.HOME} label="Explore Services" onClose={onClose} /> 
          </MenuColumn>

          {/* COLUMN 4: CAREER */}
          <MenuColumn title="Career Suite" icon={<Briefcase className="w-3.5 h-3.5 text-emerald-500" />}>
            <MenuLink to={ROUTES.CV_SERVICE} onClose={onClose}>CV / Resume Writing</MenuLink>
            <MenuLink to={ROUTES.SOP_SERVICE} onClose={onClose}>SOP Design</MenuLink>
            <MenuLink to={ROUTES.JOBPLACEMENT} onClose={onClose}>Job Placement</MenuLink>
            <div className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-2 text-center">Need Expert Advice?</p>
                <Link 
                    to={ROUTES.CONSULTANCY} 
                    onClick={onClose}
                    className="flex items-center justify-center gap-2 py-2 bg-emerald-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all"
                >
                    Book Consultation
                </Link>
            </div>
          </MenuColumn>

        </div>
      </div>
    </motion.div>
  );
};

// --- Refined Internal Components ---

const MenuColumn = ({ title, children, icon }: { title: string; children: React.ReactNode; icon: React.ReactNode }) => (
  <div className="flex flex-col gap-6">
    <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
      {icon}
      <h3 className="font-black text-slate-900 dark:text-white text-[10px] uppercase tracking-[0.2em]">
        {title}
      </h3>
    </div>
    <div className="flex flex-col gap-3.5">
        {children}
    </div>
  </div>
);

const MenuLink = ({ to, children, onClose }: { to: string; children: React.ReactNode, onClose: () => void }) => (
  <Link 
    to={to} 
    onClick={onClose}
    className="group flex items-center gap-2 text-[13px] font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
  >
    <div className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-blue-500 transition-colors" />
    <span className="line-clamp-1">{children}</span>
  </Link>
);

const ViewAllLink = ({ to, label = "View all", onClose }: { to: string, label?: string, onClose: () => void }) => (
  <Link 
    to={to} 
    onClick={onClose}
    className="group inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-600 hover:text-emerald-700 mt-2 transition-all"
  >
    {label} <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
  </Link>
);

export default ExploreMegaMenu;