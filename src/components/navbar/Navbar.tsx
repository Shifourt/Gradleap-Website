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
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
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
      className="
        sticky top-0 z-50 py-2
        bg-white dark:bg-slate-950
        border-b border-slate-200 dark:border-slate-800
        transition-colors duration-300
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* --- LEFT SIDE: Logo + Explore + Search --- */}
          <div className="flex items-center gap-6">
            {/* Logo */}
            <div className="flex-shrink-0">
              <NavLogo />
            </div>

            {/* Desktop Nav (Explore, Search, Links) moved here */}
            <div className="hidden lg:block">
              <DesktopNav active={active} setActive={setActive} />
            </div>
          </div>

          {/* --- RIGHT SIDE: Auth + Actions --- */}
          <div className="flex items-center gap-4">
            
            {/* Login / Join Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <NavAuth />
            </div>

            {/* Divider */}
            <div className="hidden lg:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

            {/* Theme & Mobile Menu */}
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
