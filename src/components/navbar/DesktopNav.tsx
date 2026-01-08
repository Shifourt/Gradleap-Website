import React, {useState, useEffect} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Video, BookOpen, Sparkles, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';
import ServicesMegaMenu from './ServicesMegaMenu';
import CoursesDropdown from './CoursesDropdown';

interface DesktopNavProps {
  active: string | null;
  setActive: (value: string | null) => void;
}

const DesktopNav: React.FC<DesktopNavProps> = ({ active, setActive }) => {
  
  return (
    <nav className="hidden md:flex items-center gap-1 p-1 bg-white/50 dark:bg-slate-950/50 rounded-full border border-slate-200 dark:border-slate-800">
      
      {/* --- HOME LINK --- */}
      <NavLink to={ROUTES.HOME} label="Home" />

      {/* REFACTORED COURSES DROPDOWN */}
      <CoursesDropdown 
        isActive={active === 'courses'} 
        onMouseEnter={() => setActive('courses')}
        onMouseLeave={() => setActive(null)}
      />

      {/* --- SERVICES --- */}
      <div 
        className="static"
        onMouseEnter={() => setActive('services')} 
        onMouseLeave={() => setActive(null)}
      >
        <NavButton label="Other Services" isActive={active === 'services'} />
        <AnimatePresence>
          {active === 'services' && (
            <motion.div 
              className="z-50"
            >
              <ServicesMegaMenu onClose={() => setActive(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <NavLink to={ROUTES.JOBPLACEMENT} label="Job" />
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