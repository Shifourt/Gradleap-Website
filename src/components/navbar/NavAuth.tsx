import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { ROUTES } from '../../utils/constants';
import { User, ChevronDown } from 'lucide-react';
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

  // 🔓 Logged OUT
  if (!isAuthenticated) {
    return (
      <div className="hidden md:flex items-center gap-3">
        <Link
          to={ROUTES.LOGIN}
          className="px-5 py-3 bg-white text-gray-700 border border-gray-200 rounded-xl font-semibold hover:border-primary hover:text-primary transition-all"
        >
          Log in
        </Link>

        <Link
          to={ROUTES.CONSULTANCY}
          className="px-5 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-secondary transition-all shadow-lg shadow-primary/30"
        >
          Free Consultation
        </Link>
      </div>
    );
  }

  // 🔐 Logged IN
  return (
    <div
      className="relative hidden md:flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full border border-gray-200 hover:border-primary-200 hover:bg-gray-50 transition-all">
        <span className="text-sm font-medium text-gray-700 pl-2">
          {user?.firstName}
        </span>

        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold border-2 border-white shadow-sm">
          {user?.firstName?.[0]}
        </div>

        <ChevronDown className="w-4 h-4 text-gray-400" />
      </button>

      {open && (
        <ProfileDropdown user={user} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default NavAuth;
