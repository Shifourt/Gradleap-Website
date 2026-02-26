import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../routes/routes';
import { ChevronDown, UserCircle } from 'lucide-react';
import ProfileDropdown from './ProfileDropdown';
import { useState } from 'react';

const NavAuth = () => {
  // logout and user now come from your verified AuthContext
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
          to={ROUTES.REGISTER} // Updated to Register to start your new flow
          className="px-5 py-3 rounded-xl font-semibold text-sm
                     bg-primary text-white
                     hover:bg-emerald-600
                     shadow-lg shadow-primary/30
                     transition-all"
        >
          Join Now
        </Link>
      </div>
    );
  }

  /* ===================== */
  /* 🔐 Logged IN          */
  /* ===================== */
  
  // Logic to handle name display from your backend 'name' string
  const displayName = user?.name || user?.username || 'User';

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
          {displayName}
        </span>

        <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 overflow-hidden ring-1 ring-slate-200 dark:ring-slate-700 group-hover:ring-blue-500 transition-all">
          {user?.photo ? <img src={user.photo} alt={user.name} className="w-full h-full object-cover" /> : <UserCircle className="w-6 h-6" />}
        </div>

        <ChevronDown
          className={`w-4 h-4 text-muted transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Since ProfileDropdown now expects the updated User object, 
          make sure you cast it correctly if TypeScript complains 
      */}
      {open && user && (
        <ProfileDropdown user={user as any} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default NavAuth;