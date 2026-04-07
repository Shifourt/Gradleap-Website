import React from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';
const ExploreMegaMenu = React.lazy(() => import('./ExploreMegaMenu'));
const CourseMegaMenu = React.lazy(() => import('./CourseMegaMenu'));
// Make sure this path points to where you saved the SearchBar file
import SearchBar from '../search/SearchBar';

interface DesktopNavProps {
  active: string | null;
  setActive: (value: string | null) => void;
}

const DesktopNav: React.FC<DesktopNavProps> = ({ active, setActive }) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="hidden md:flex items-center gap-6 ml-6 lg:gap-8 lg:ml-8">

      {/* 2. COURSES TRIGGER */}
      <div
        className="relative h-full flex items-center"
        onMouseEnter={() => {
          setActive('courses');
          import('./CourseMegaMenu'); // Prefetch chunk on hover
        }}
        onMouseLeave={() => setActive(null)}
      >
        <button
          className={`
                group flex items-center gap-2 px-1 py-2 text-[11px] font-black uppercase tracking-widest transition-all
                ${active === 'courses' ? 'text-primary' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}
            `}
        >
          Courses
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-300 ${active === 'courses' ? 'rotate-180 text-primary' : 'opacity-40'}`}
          />
        </button>

        {/* Course Mega Menu Dropdown */}
        <AnimatePresence>
          {active === 'courses' && (
            <React.Suspense fallback={null}>
              <CourseMegaMenu onClose={() => setActive(null)} />
            </React.Suspense>
          )}
        </AnimatePresence>
      </div>

      {/* 3. NAV LINKS */}
      <SimpleNavLink to={ROUTES.EBOOKS} label="Books" active={location.pathname === ROUTES.SHOP && new URLSearchParams(location.search).get('type') === 'books'} />

      {/* 1. EXPLORE TRIGGER */}
      <div
        className="relative h-full flex items-center"
        onMouseEnter={() => {
          setActive('explore');
          import('./ExploreMegaMenu'); // Prefetch chunk on hover
        }}
        onMouseLeave={() => setActive(null)}
      >
        <button
          className={`
                group flex items-center gap-2 px-1 py-2 text-[11px] font-black uppercase tracking-widest transition-all
                ${active === 'explore' ? 'text-blue-600' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}
            `}
        >
          Explore
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-300 ${active === 'explore' ? 'rotate-180 text-blue-600' : 'opacity-40'}`}
          />
        </button>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {active === 'explore' && (
            <React.Suspense fallback={null}>
              <ExploreMegaMenu onClose={() => setActive(null)} />
            </React.Suspense>
          )}
        </AnimatePresence>
      </div>

      {/* 4. NEW SEARCH BAR */}
      <div className="ml-2">
        <SearchBar />
      </div>

    </nav>
  );
};

// --- Helper Component ---
const SimpleNavLink = ({ to, label, active }: { to: string; label: string; active?: boolean }) => (
  <Link
    to={to}
    className={`
      relative text-[11px] font-bold uppercase tracking-widest transition-colors whitespace-nowrap
      ${active ? 'text-blue-600' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}
    `}
  >
    {label}
    {active && (
      <m.div
        layoutId="nav-underline"
        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-blue-600 rounded-full"
      />
    )}
  </Link>
);

export default DesktopNav;