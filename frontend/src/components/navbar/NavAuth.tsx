import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../routes/routes';
import { ChevronDown, UserCircle } from 'lucide-react';
import ProfileDropdown from './ProfileDropdown';
import { useState } from 'react';

const NavAuth = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // 🚀 HELPER FUNCTION TO FIX MEDIA URLS
  const getMediaUrl = (path: string | undefined) => {
    if (!path) return null;
    // Return immediately if it's already a full URL or a local blob
    if (path.startsWith('http') || path.startsWith('blob:')) return path;

    // Cleanly remove /api/v1 from the base URL to get the root domain
    const API_BASE = import.meta.env.VITE_API_URL?.split('/api/v1')[0] || '';

    // Ensure there is a slash between the base and the path
    return `${API_BASE}${path.startsWith('/') ? '' : '/'}${path}`;
  };

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
    setOpen(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="hidden md:flex items-center gap-3">
        {/* ... Login/Join Links (Keep same) ... */}
        <Link to={ROUTES.LOGIN} className="px-5 py-3 rounded-xl font-semibold text-sm bg-white dark:bg-slate-900 text-muted hover:text-primary border border-default hover:border-primary/40 transition-all">Log in</Link>
        <Link to={ROUTES.REGISTER} className="px-5 py-3 rounded-xl font-semibold text-sm bg-primary text-white hover:bg-emerald-600 shadow-lg shadow-primary/30 transition-all">Join Now</Link>
      </div>
    );
  }

  const displayName = user?.name || user?.username || 'User';

  return (
    <div
      className="relative hidden md:flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-3 pl-3 pr-2 py-1.5 rounded-full border border-default hover:border-primary/40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
        <span className="text-sm font-medium text-muted">
          {displayName}
        </span>

        <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 overflow-hidden ring-1 ring-slate-200 dark:ring-slate-700 group-hover:ring-blue-500 transition-all">
          {/* 🚀 FIXED LINE BELOW: Using getMediaUrl helper */}
          {user?.photo ? (
            <img
              src={getMediaUrl(user.photo)}
              alt={user.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback if the image fails to load
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <UserCircle className="w-6 h-6" />
          )}
        </div>

        <ChevronDown className={`w-4 h-4 text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && user && (
        <ProfileDropdown user={user as any} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default NavAuth;