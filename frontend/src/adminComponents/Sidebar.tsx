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
  X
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
      { icon: PackageCheck, label: 'Orders', path: '/orders', roles: STAFF_ROLES },
      { icon: Ticket, label: 'Marketing Promo', path: '/promo-codes', roles: STAFF_ROLES },
      { icon: AlertCircle, label: 'Installments', path: '/overdue-installments', roles: STAFF_ROLES },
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
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] lg:hidden animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={cn(
        "bg-slate-950 text-slate-300 h-screen flex flex-col fixed left-0 top-0 z-[70] transition-all duration-300 ease-in-out",
        "w-64 lg:translate-x-0", // Desktop: Always visible
        isOpen ? "translate-x-0 shadow-2xl shadow-black/50" : "-translate-x-full" // Mobile: Toggle visibility
      )}>
        <div className="p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">GradLeap</span>
          </div>
          {/* Mobile Close Button */}
          <button 
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-slate-900 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-8 custom-scrollbar">
          {filteredGroups.map((group) => (
            <div key={group.title} className="space-y-2">
              <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                {group.title}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => {
                        if (window.innerWidth < 1024) onClose?.();
                    }}
                    className={({ isActive }) => cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group",
                      isActive
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                        : "hover:bg-slate-900 hover:text-white"
                    )}
                  >
                    <item.icon className={cn(
                      "w-4.5 h-4.5 transition-colors",
                      "group-hover:text-white"
                    )} />
                    <span className="font-medium text-sm">{item.label}</span>
                    <ChevronRight className={cn(
                      "w-3.5 h-3.5 ml-auto opacity-0 -translate-x-2 transition-all",
                      "group-hover:opacity-100 group-hover:translate-x-0"
                    )} />
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-rose-500/10 text-rose-500 transition-colors text-sm font-black uppercase tracking-widest"
          >
            <LogOut className="w-4 h-4" />
            <span>Exit Session</span>
          </button>
        </div>
      </aside>
    </>
  );
};
