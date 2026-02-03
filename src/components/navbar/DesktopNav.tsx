import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';
import ExploreMegaMenu from './ExploreMegaMenu';
// Make sure this path points to where you saved the SearchBar file
import SearchBar from './search/SearchBar';

interface DesktopNavProps {
  active: string | null;
  setActive: (value: string | null) => void;
}

const DesktopNav: React.FC<DesktopNavProps> = ({ active, setActive }) => {
  const location = useLocation();

  return (
    <nav className="hidden md:flex items-center gap-6 ml-6 lg:gap-8 lg:ml-8">
      
      {/* 1. EXPLORE TRIGGER */}
      <div 
        className="relative h-full flex items-center"
        onMouseEnter={() => setActive('explore')}
        onMouseLeave={() => setActive(null)}
      >
        <button 
            className={`
                group flex items-center gap-2 px-1 py-2 text-[11px] font-bold uppercase tracking-widest transition-all
                ${active === 'explore' ? 'text-blue-600' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}
            `}
        >
            <Sparkles size={14} className={active === 'explore' ? 'text-blue-500' : 'opacity-40 group-hover:opacity-100'} />
            Explore
            <ChevronDown 
              className={`w-3.5 h-3.5 transition-transform duration-300 ${active === 'explore' ? 'rotate-180 text-blue-600' : 'opacity-40'}`} 
            />
        </button>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
            {active === 'explore' && (
                 <ExploreMegaMenu onClose={() => setActive(null)} />
            )}
        </AnimatePresence>
      </div>

      {/* 2. NAV LINKS */}
      <SimpleNavLink to={ROUTES.EBOOKS} label="Books" active={location.pathname === ROUTES.EBOOKS} />

      {/* 3. NEW SEARCH BAR 
          The SearchBar handles its own state, expansion logic, and API calls. 
      */}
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
      <motion.div 
        layoutId="nav-underline"
        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-blue-600 rounded-full"
      />
    )}
  </Link>
);

export default DesktopNav;