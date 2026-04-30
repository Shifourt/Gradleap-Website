import { m } from "framer-motion";
import { BookOpen, Home, ChevronLeft, LayoutDashboard, Library, Settings, LogOut, User as UserIcon, Users, Presentation, Calendar } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
// ... (keep your other imports same)
import NavLogo from '../../components/navbar/NavLogo';
import ThemeToggle from "@/src/components/navbar/ThemeToggle";
import { useAuth } from '../../context/AuthContext';
import { UserAvatar } from "../../components/common/UserAvatar";

const DashboardSidebar = ({ onClose }: { onClose?: () => void }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(`${path}/`);
  
  const userRole = user?.role?.toUpperCase() || 'STUDENT';

  const navItemClass = (active: boolean) => `
    relative w-full px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-300 group
    ${active
      ? "text-primary dark:text-white font-black"
      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}
  `;

  const NavLink = ({ to, active, children }: { to: string, active: boolean, children: React.ReactNode }) => (
    <Link to={to} className={navItemClass(active)} onClick={onClose}>
      {active && (
        <m.div
          layoutId="sidebar-active"
          className="absolute inset-0 bg-primary/10 dark:bg-primary/20 rounded-xl border border-primary/20"
          initial={false}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <m.div 
        whileTap={{ scale: 0.97 }}
        className="relative z-10 flex items-center gap-3 w-full"
      >
        {children}
      </m.div>
    </Link>
  );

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
      <nav className="flex-grow px-4 space-y-6 mt-6 overflow-y-auto custom-scrollbar italic-scroll">
        
        {/* SECTION: Overview */}
        <div>
          <div className="text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em] mb-3 px-3">Main</div>
          <div className="space-y-1">
            <NavLink to="/dashboard" active={location.pathname === '/dashboard'}>
              <LayoutDashboard size={18} />
              <span className="text-sm font-bold">Overview</span>
            </NavLink>
          </div>
        </div>

        {/* SECTION: Learning (Students Only) */}
        {userRole === 'STUDENT' && (
          <div>
            <div className="text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em] mb-3 px-3">Learning Hub</div>
            <div className="space-y-1">
              <NavLink to="/dashboard/courses" active={isActive('/dashboard/courses')}>
                <BookOpen size={18} />
                <span className="text-sm font-bold">My Courses</span>
              </NavLink>

              <NavLink to="/dashboard/library" active={isActive('/dashboard/library')}>
                <Library size={18} />
                <span className="text-sm font-bold">My E-Books</span>
              </NavLink>
            </div>
          </div>
        )}

        {/* SECTION: Teaching (Instructors Only) */}
        {userRole === 'INSTRUCTOR' && (
          <div>
            <div className="text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em] mb-3 px-3">Teaching Hub</div>
            <div className="space-y-1">
              <NavLink to="/dashboard/teaching/batches" active={isActive('/dashboard/teaching/batches')}>
                <Presentation size={18} />
                <span className="text-sm font-bold">My Batches</span>
              </NavLink>

              <NavLink to="/dashboard/teaching/students" active={isActive('/dashboard/teaching/students')}>
                <Users size={18} />
                <span className="text-sm font-bold">My Students</span>
              </NavLink>
            </div>
          </div>
        )}

        {/* SECTION: Settings */}
        <div>
          <div className="text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em] mb-3 px-3">Account Settings</div>
          <div className="space-y-1">
             <NavLink to="/dashboard/settings" active={isActive('/dashboard/settings')}>
               <Settings size={18} />
               <span className="text-sm font-bold">Settings</span>
             </NavLink>
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
        <Link to="/" className="w-full px-3 py-2.5 rounded-xl flex items-center gap-3 text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary hover:bg-slate-50 dark:hover:bg-blue-500/5 transition-all font-bold text-sm">
          <Home size={18} />
          <span>Return Home</span>
        </Link>

        <Link 
           to="/dashboard/profile" 
           className={`w-full px-3 py-2.5 rounded-xl flex items-center gap-3 transition-all font-bold text-sm mb-2 ${isActive('/dashboard/profile') ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-slate-50 dark:hover:bg-blue-500/5'}`}
        >
          <UserIcon size={18} />
          <span>Public Profile</span>
        </Link>

        <div className="pt-2">
           <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
              <UserAvatar user={user} size="sm" />
              <div className="flex flex-col min-w-0 flex-1">
                 <span className="text-xs font-black text-slate-900 dark:text-white truncate leading-tight">{user?.name || 'Student'}</span>
                 <span className="text-[10px] text-slate-400 truncate tracking-wide">ID: {user?.id?.toString().slice(-6) || 'GRAD-2024'}</span>
              </div>
              <button 
                title="Sign Out"
                className="p-2 ml-1 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-all"
                onClick={logout}
              >
                 <LogOut size={16} />
              </button>
           </div>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;