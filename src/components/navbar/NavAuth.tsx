import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { ROUTES } from '../../utils/constants';
import { ChevronDown } from 'lucide-react';
import ProfileDropdown from './ProfileDropdown';
import { useState } from 'react';

const NavAuth = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
    setOpen(false);
  };

  /* ===================== */
  /* 🔓 Logged OUT         */
  /* ===================== */
  if (!isAuthenticated) {
    return (
      <div className="hidden md:flex items-center gap-3">

        <Link
          to={ROUTES.LOGIN}
          className="px-5 py-3 rounded-xl font-semibold text-sm
                     bg-white dark:bg-slate-900
                     text-muted hover:text-primary
                     border border-default
                     hover:border-primary/40
                     transition-all"
        >
          Log in
        </Link>

        <Link
          to={ROUTES.CONSULTANCY}
          className="px-5 py-3 rounded-xl font-semibold text-sm
                     bg-primary text-white
                     hover:bg-secondary
                     shadow-lg shadow-primary/30
                     transition-all"
        >
          Free Consultation
        </Link>
      </div>
    );
  }

  /* ===================== */
  /* 🔐 Logged IN          */
  /* ===================== */
  return (
    <div
      className="relative hidden md:flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center gap-3 pl-3 pr-2 py-1.5 rounded-full
                   border border-default
                   hover:border-primary/40
                   hover:bg-slate-100 dark:hover:bg-slate-800
                   transition-all"
      >
        <span className="text-sm font-medium text-muted">
          {user?.firstName}
        </span>

        <div
          className="w-8 h-8 rounded-full
                     bg-primary/10 text-primary
                     flex items-center justify-center
                     text-sm font-bold
                     border border-white dark:border-slate-900
                     shadow-sm"
        >
          {user?.firstName?.[0]}
        </div>

        <ChevronDown
          className={`w-4 h-4 text-muted transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ProfileDropdown user={user} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default NavAuth;
