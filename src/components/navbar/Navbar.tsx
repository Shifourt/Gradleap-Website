// src/components/navbar/Navbar.tsx

import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';

import NavLogo from './NavLogo';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';
import ThemeToggle from './ThemeToggle';
import NavAuth from './NavAuth';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const [active, setActive] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  
  const navRef = useRef<HTMLElement>(null);

  // Handle "Hide on Scroll" logic
  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      // Only hide if we aren't at the very top (threshold of 100px)
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); 
      } else {
        setIsVisible(true); 
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  // Handle Click Outside
  useEffect(() => {
    const close = (e: MouseEvent) => {
      // Use "as Node" safely
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActive(null);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <nav
      ref={navRef}
      className={`
        sticky top-0 z-50 py-2 h-20
        bg-white dark:bg-slate-950
        border-b border-slate-200 dark:border-slate-800
        transition-all duration-300 ease-in-out
        ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0">
              <NavLogo />
            </div>
            <div className="hidden lg:block">
              <DesktopNav active={active} setActive={setActive} />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-3">
              <NavAuth />
            </div>
            <div className="hidden lg:block h-6 w-px bg-slate-200 dark:bg-slate-700" />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <MobileNav
                open={mobileOpen}
                setOpen={setMobileOpen}
                user={user}
                isAuthenticated={isAuthenticated}
                onLogout={handleLogout}
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;