import { LayoutDashboard, User, LogOut, LifeBuoy } from 'lucide-react';
import { ROUTES } from '../../routes/routes';
import DropdownItem from './DropdownItem';
import React from 'react';

// Updated interface to match your real backend User object
interface ProfileDropdownProps {
  user: {
    username: string;
    name: string;
    email: string;
  };
  onLogout: () => void;
}

const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ user, onLogout }) => {
  return (
    <div
      className="
        absolute top-full right-0 mt-0.5 w-56
        bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl
        rounded-xl
        border border-default
        p-2
        animate-in fade-in slide-in-from-top-1 duration-150 shadow-2xl shadow-black/25
      "
    >
      {/* User Info */}
      <div className="px-4 py-3 border-b border-default mb-1">
        <p className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate">
          {user.name}
        </p>
        <p className="text-xs text-muted truncate">
          {user.email}
        </p>
      </div>

      {/* Links */}
      <DropdownItem to={ROUTES.PROFILE} icon={User}>
        Profile
      </DropdownItem>
      <DropdownItem to={ROUTES.DASHBOARD} icon={LayoutDashboard}>
        Dashboard
      </DropdownItem>
      <DropdownItem to="/dashboard/support" icon={LifeBuoy}>
        Support
      </DropdownItem>

      <div className="h-px bg-slate-200 dark:bg-slate-800 my-1" />

      {/* Logout */}
      <button
        onClick={onLogout}
        className="
          w-full flex items-center gap-3 px-4 py-2.5 rounded-lg
          text-sm font-medium text-red-600 dark:text-red-400
          hover:bg-red-50 dark:hover:bg-red-900/20
          transition-colors
        "
      >
        <LogOut className="w-4 h-4" />
        Sign out
      </button>
    </div>
  );
};

export default ProfileDropdown;