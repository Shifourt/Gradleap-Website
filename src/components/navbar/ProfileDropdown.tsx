import { LayoutDashboard, User, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import DropdownItem from './DropdownItem';

const ProfileDropdown = ({ user, onLogout }: any) => {
  return (
    <div className="absolute top-full right-0 w-56 mt-1 bg-white rounded-xl shadow-xl border p-2">
      <div className="px-4 py-3 border-b mb-1">
        <p className="text-sm font-medium">{user.firstName} {user.lastName}</p>
        <p className="text-xs text-gray-500">{user.email}</p>
      </div>

      <DropdownItem to={ROUTES.DASHBOARD} icon={LayoutDashboard}>Dashboard</DropdownItem>
      <DropdownItem to={ROUTES.PROFILE} icon={User}>Profile</DropdownItem>

      <div className="h-px bg-gray-100 my-1" />

      <button
        onClick={onLogout}
        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg"
      >
        <LogOut className="w-4 h-4" />
        Sign Out
      </button>
    </div>
  );
};

export default ProfileDropdown;
