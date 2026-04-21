import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  UserRound,
  Ticket,
  CreditCard,
  GraduationCap,
  ShoppingBag,
  MessageSquare,
  ChevronRight,
  ClipboardCheck,
  Tags,
  UserPlus,
  PenTool,
  MessageCircle,
  AlertCircle,
  FileText,
  LogOut,
  BookMarked,
  PackageCheck,
  CreditCard as PaymentIcon,
  X,
  Layers
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useAuth } from '../context/AuthContext';

type AdminRole = 'SUPERADMIN' | 'STAFF' | 'INSTRUCTOR';

const ALL_ROLES: AdminRole[] = ['SUPERADMIN', 'STAFF', 'INSTRUCTOR'];
const STAFF_ROLES: AdminRole[] = ['SUPERADMIN', 'STAFF'];
const ADMIN_ONLY: AdminRole[] = ['SUPERADMIN'];

const menuGroups = [
  {
    title: 'Core',
    items: [
      { icon: LayoutDashboard, label: 'Overview', path: '/', roles: STAFF_ROLES },
      { icon: UserRound, label: 'Instructors', path: '/instructors', roles: ADMIN_ONLY },
      { icon: Users, label: 'Student Directory', path: '/students', roles: STAFF_ROLES },
    ]
  },
  {
    title: 'Academic',
    items: [
      { icon: BookOpen, label: 'Courses', path: '/courses', roles: ALL_ROLES },
      { icon: BookMarked, label: 'Course Categories', path: '/course-categories', roles: STAFF_ROLES },
      { icon: UserPlus, label: 'Direct Enrollments', path: '/enrollments', roles: STAFF_ROLES },
      { icon: ClipboardCheck, label: 'Quiz Management', path: '/quiz-attempts', roles: ALL_ROLES },
    ]
  },
  {
    title: 'Commerce',
    items: [
      { icon: ShoppingBag, label: 'Book Store', path: '/books', roles: STAFF_ROLES },
      { icon: Layers, label: 'Book Categories', path: '/book-categories', roles: STAFF_ROLES },
      { icon: Tags, label: 'Combo Offers', path: '/bundles', roles: STAFF_ROLES },
      { icon: PackageCheck, label: 'Orders', path: '/orders', roles: STAFF_ROLES },
      { icon: Ticket, label: 'Marketing Promo', path: '/promo-codes', roles: STAFF_ROLES },
      { icon: AlertCircle, label: 'Installments', path: '/overdue-installments', roles: STAFF_ROLES },
      { icon: FileText, label: 'Free Resources', path: '/resources', roles: STAFF_ROLES },
    ]
  },
  {
    title: 'Community',
    items: [
      { icon: PenTool, label: 'Blog Posts', path: '/blogs', roles: ALL_ROLES },
      { icon: MessageCircle, label: 'Member Comments', path: '/blog-comments', roles: ALL_ROLES },
    ]
  },
  {
    title: 'Support',
    items: [
      { icon: Ticket, label: 'Tickets', path: '/tickets', roles: STAFF_ROLES },
      { icon: MessageSquare, label: 'Consultations', path: '/consultations', roles: STAFF_ROLES },
      { icon: FileText, label: 'Services', path: '/service-requests', roles: STAFF_ROLES },
    ]
  }
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const { user, logout } = useAuth();
  // Ensure we use uppercase for consistent matching with backend ROLE_CHOICES
  const userRole = (user?.role?.toUpperCase() || 'INSTRUCTOR') as AdminRole;

  const filteredGroups = menuGroups.map(group => ({
    ...group,
    items: group.items.filter(item => item.roles.includes(userRole))
  })).filter(group => group.items.length > 0);

    return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 z-[60] lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={cn(
        "bg-slate-950 text-slate-300 h-screen flex flex-col fixed left-0 top-0 z-[70] transition-all duration-200 ease-in-out",
        "w-60 lg:translate-x-0", // Desktop: Always visible
        isOpen ? "translate-x-0 shadow-2xl shadow-black/50" : "-translate-x-full" // Mobile: Toggle visibility
      )}>
        <div className="p-4 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center font-black text-white text-xs">GL</div>
            <span className="text-lg font-bold text-white tracking-tight">AdminPanel</span>
          </div>
          {/* Mobile Close Button */}
          <button 
            onClick={onClose}
            className="lg:hidden p-1.5 hover:bg-slate-900 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-4 custom-scrollbar">
          {filteredGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <p className="px-3 text-[9px] font-black text-slate-600 uppercase tracking-widest">
                {group.title}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => {
                        if (window.innerWidth < 1024) onClose?.();
                    }}
                    className={({ isActive }) => cn(
                      "flex items-center gap-2.5 px-3 py-1.5 rounded-lg transition-colors group",
                      isActive
                        ? "bg-blue-600 text-white shadow-md shadow-blue-900/10"
                        : "hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="font-semibold text-xs">{item.label}</span>
                    <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100" />
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-white/5">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-rose-500/10 text-rose-500 transition-colors text-xs font-black uppercase tracking-wider"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};
