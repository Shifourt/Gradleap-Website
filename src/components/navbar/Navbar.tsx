import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';

import NavLogo from './NavLogo';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';
import ProfileDropdown from './ProfileDropdown';
import NavAuth from './NavAuth';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const [active, setActive] = useState(null);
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
<nav className="sticky top-0 z-50 bg-white/90 border-b border-gray-100">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-20">

      {/* LEFT */}
      <NavLogo />

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        {/* Desktop menu */}
        <div className="hidden lg:flex items-center gap-4">
          <DesktopNav active={active} setActive={setActive} />
          <NavAuth />
        </div>
            {/* Mobile slide menu */}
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

  {isAuthenticated && user && active === 'profile' && (
    <ProfileDropdown user={user} onLogout={handleLogout} />
  )}
</nav>

  );
};

export default Navbar;
