import { BookOpen, Home, ChevronLeft, UserCircle, LayoutDashboard, Library, LifeBuoy } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
// ... (keep your other imports same)
import NavLogo from '../../components/navbar/NavLogo';
import ThemeToggle from "@/src/components/navbar/ThemeToggle";
import { useAuth } from '../../hooks/useAuth';
import { getMediaUrl } from '../../utils/mediaUrl';

const DashboardSidebar = ({ onClose }: { onClose?: () => void }) => {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  const navItemClass = (active: boolean) => `
    relative w-full px-3 py-2.5 rounded-lg flex items-center gap-3 transition-all duration-200 group
    ${active
      ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white font-medium"
      : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-slate-200"}
  `;

  return (
    <aside className="relative w-72 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 h-full flex flex-col">

      {/* Collapse Button */}
      <div className="hidden lg:block absolute -right-[12px] top-8 z-50">
        <button
          onClick={onClose}
          className="w-6 h-6 flex items-center justify-center rounded-full 
                     bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 
                     text-slate-400 hover:text-slate-600 dark:hover:text-slate-300
                     shadow-sm hover:shadow-md transition-all hover:scale-110"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Header */}
      <div className="p-6 pb-4 flex justify-between items-center">
        <NavLogo />
        <div className="scale-90"><ThemeToggle /></div>
      </div>

      {/* Navigation */}
      <nav className="flex-grow px-4 space-y-1 mt-2">
        <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-600 uppercase tracking-wider mb-2 px-2">Menu</div>

        <Link to="/dashboard" className={navItemClass(location.pathname === '/dashboard')}>
          <LayoutDashboard className="w-4.5 h-4.5" />
          <span>Overview</span>
        </Link>

        <Link to="/dashboard/courses" className={navItemClass(isActive('/dashboard/courses'))}>
          <BookOpen className="w-4.5 h-4.5" />
          <span>My Courses</span>
        </Link>

        <Link to="/dashboard/library" className={navItemClass(isActive('/dashboard/library'))}>
          <Library className="w-4.5 h-4.5" />
          <span>My Books</span>
        </Link>

        {/* 🚀 NEW SUPPORT LINK */}
        <Link to="/dashboard/support" className={navItemClass(isActive('/dashboard/support'))}>
          <LifeBuoy className="w-4.5 h-4.5" />
          <span>Support Tickets</span>
        </Link>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <Link to="/" className="w-full px-3 py-2 rounded-lg flex items-center gap-3 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
          <Home className="w-4.5 h-4.5" />
          <span className="text-sm">Back to Website</span>
        </Link>

        <Link to="/dashboard/profile" className="flex items-center gap-3 p-2 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all group">
          <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 overflow-hidden ring-1 ring-slate-200 dark:ring-slate-700 group-hover:ring-blue-500 transition-all">
            {user?.photo ? <img src={getMediaUrl(user.photo) || ''} alt={user.name} className="w-full h-full object-cover" /> : <UserCircle className="w-6 h-6" />}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{user?.name || 'Guest User'}</span>
            <span className="text-[11px] text-slate-400 truncate">@{user?.username || 'student'}</span>
          </div>
        </Link>
      </div>
    </aside>
  );
};

export default DashboardSidebar;