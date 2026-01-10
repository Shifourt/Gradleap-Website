import { BookOpen, Video, X, Home, ChevronLeft, UserCircle } from "lucide-react"; 
import { Link } from "react-router-dom";
import { ROUTES } from "@/src/routes/routes";
import NavLogo from '../../components/navbar/NavLogo';
import ThemeToggle from "@/src/components/navbar/ThemeToggle";
import { useAuth } from '../../hooks/useAuth'; // Import Auth Hook

const DashboardSidebar = ({ activeType, onChange, onClose }: any) => {
  const { user } = useAuth(); // Get real user data

  const navItemClass = (isActive: boolean) => `
    relative w-full px-3 py-2.5 rounded-lg flex items-center gap-3 transition-all duration-200 group
    ${isActive 
      ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white font-medium" 
      : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-slate-200"}
  `;

  return (
    <aside className="relative w-72 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 h-full flex flex-col">
      
      {/* Desktop collapse button - Positioned perfectly on the border */}
      <div className="hidden lg:block absolute -right-[12px] top-8 z-50">
        <button
          onClick={onClose}
          className="w-6 h-6 flex items-center justify-center rounded-full 
                     bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 
                     text-slate-400 hover:text-slate-600 dark:hover:text-slate-300
                     shadow-sm hover:shadow-md transition-all scale-100 hover:scale-110"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      </div>
      
      {/* Sidebar Header */}
      <div className="p-6 pb-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
           {/* Placeholder Logo Icon */}
          <NavLogo />
        </div>
        
        <div className="flex items-center gap-1">
          <div className="scale-90"><ThemeToggle /></div>
          {onClose && (
            <button onClick={onClose} className="lg:hidden p-1 text-slate-500 hover:bg-slate-100 rounded-md transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-grow px-4 space-y-1 mt-2">
        <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-600 uppercase tracking-wider mb-2 px-2">Learning</div>
        
        <Link
          to="/dashboard"
          onClick={() => onChange("recorded")}
          className={navItemClass(activeType === "recorded")}
        >
          <BookOpen className="w-4.5 h-4.5" /> 
          <span>Recorded Courses</span>
        </Link>

        <Link
          to="/dashboard"
          onClick={() => onChange("live")}
          className={navItemClass(activeType === "live")}
        >
          <Video className="w-4.5 h-4.5" /> 
          <span>Live Courses</span>
        </Link>
        <Link
        to="/dashboard"
        onClick={() => onChange("ebook")} // Set type to ebook
        className={navItemClass(activeType === "ebook")}
      >
        <BookOpen className="w-4.5 h-4.5" /> 
        <span>Purchased E-books</span>
      </Link>
      </nav>

      {/* Footer Section */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <Link
          to={ROUTES.HOME}
          className="w-full px-3 py-2 rounded-lg flex items-center gap-3 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
        >
          <Home className="w-4.5 h-4.5" /> 
          <span className="text-sm">Back to Website</span>
        </Link>

        {/* Dynamic User Profile Link */}
        <Link
          to="/dashboard/profile"
          className="flex items-center gap-3 p-2 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all group"
        >
          <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 overflow-hidden ring-1 ring-slate-200 dark:ring-slate-700 group-hover:ring-blue-500 transition-all">
            {user?.photo ? (
               <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
            ) : (
               <UserCircle className="w-6 h-6" />
            )}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                {user?.name || 'Guest User'}
            </span>
            <span className="text-[11px] text-slate-400 truncate">
                @{user?.username || 'student'}
            </span>
          </div>
        </Link>
      </div>
    </aside>
  );
};

export default DashboardSidebar;