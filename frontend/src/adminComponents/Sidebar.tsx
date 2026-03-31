import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  UserRound,
  Ticket,
  CreditCard,
  Settings,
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
  LogOut
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useAuth } from '../context/AuthContext';

type AdminRole = 'SUPERADMIN' | 'STAFF' | 'INSTRUCTOR';

const ALL_ROLES: AdminRole[] = ['SUPERADMIN', 'STAFF', 'INSTRUCTOR'];
const STAFF_ROLES: AdminRole[] = ['SUPERADMIN', 'STAFF'];
const ADMIN_ONLY: AdminRole[] = ['SUPERADMIN'];

const menuGroups = [
  {
    title: 'Dashboard',
    items: [
      { icon: LayoutDashboard, label: 'Overview', path: '/', roles: STAFF_ROLES },
    ]
  },
  {
    title: 'Accounts',
    items: [
      { icon: UserRound, label: 'Instructors', path: '/instructors', roles: ADMIN_ONLY },
    ]
  },
  {
    title: 'Academic',
    items: [
      { icon: BookOpen, label: 'Courses', path: '/courses', roles: ALL_ROLES },
      { icon: Tags, label: 'Course Categories', path: '/course-categories', roles: STAFF_ROLES },
    ]
  },
  {
    title: 'Shop',
    items: [
      { icon: ShoppingBag, label: 'Books', path: '/books', roles: STAFF_ROLES },
      { icon: Tags, label: 'Book Categories', path: '/book-categories', roles: STAFF_ROLES },
    ]
  },
  {
    title: 'Students',
    items: [
      { icon: Users, label: 'Students List', path: '/students', roles: STAFF_ROLES },
      { icon: UserPlus, label: 'Enrollments', path: '/enrollments', roles: STAFF_ROLES },
      { icon: ClipboardCheck, label: 'Quiz Attempts', path: '/quiz-attempts', roles: ALL_ROLES },
    ]
  },
  {
    title: 'Support',
    items: [
      { icon: Ticket, label: 'Support Tickets', path: '/tickets', roles: STAFF_ROLES },
      { icon: Tags, label: 'Ticket Categories', path: '/ticket-categories', roles: STAFF_ROLES },
      { icon: MessageSquare, label: 'Consultations', path: '/consultations', roles: STAFF_ROLES },
      { icon: FileText, label: 'Service Requests', path: '/service-requests', roles: STAFF_ROLES },
    ]
  },
  {
    title: 'Financials',
    items: [
      { icon: CreditCard, label: 'Orders', path: '/orders', roles: STAFF_ROLES },
      { icon: Ticket, label: 'Promo Codes', path: '/promo-codes', roles: STAFF_ROLES },
      { icon: AlertCircle, label: 'Overdue Installments', path: '/overdue-installments', roles: STAFF_ROLES },
    ]
  },
  {
    title: 'Content',
    items: [
      { icon: PenTool, label: 'Blogs', path: '/blogs', roles: ALL_ROLES },
      { icon: Tags, label: 'Blog Categories', path: '/blog-categories', roles: ALL_ROLES },
      { icon: MessageCircle, label: 'Blog Comments', path: '/blog-comments', roles: ALL_ROLES },
    ]
  }
];

export const Sidebar = () => {
  const { user, logout } = useAuth();
  // Ensure we use uppercase for consistent matching with backend ROLE_CHOICES
  const userRole = (user?.role?.toUpperCase() || 'INSTRUCTOR') as AdminRole;

  const filteredGroups = menuGroups.map(group => ({
    ...group,
    items: group.items.filter(item => item.roles.includes(userRole))
  })).filter(group => group.items.length > 0);

  return (
    <aside className="w-64 bg-slate-950 text-slate-300 h-screen flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <GraduationCap className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">GradLeap</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-8 text-scroll">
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

      <div className="p-4 border-t border-slate-800 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-900 transition-colors text-sm">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </button>
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-rose-500/10 text-rose-500 transition-colors text-sm font-bold"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};
