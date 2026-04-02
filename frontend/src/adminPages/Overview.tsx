import React, { useState, useEffect } from 'react';
import { getAdminStats, getRecentTransactions, getAdminEnrollmentFeed } from '../api/adminService';
import { StatCardsGrid } from '../adminComponents/StatCards';
import { DashboardStatSkeleton } from '../components/shared/skeletons/DashboardStatSkeleton';
import { DataTable } from '../adminComponents/DataTable';
import {
  DollarSign,
  Users,
  GraduationCap,
  Clock,
  ArrowUpRight,
  MoreHorizontal
} from 'lucide-react';
import { Transaction, StatCardProps } from '../utils/adminTypes';
import { m } from 'framer-motion';
import { useNotification } from '../components/NotificationContext';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { AdminCharts } from '../adminComponents/AdminCharts';

export const Overview = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  
  // Hard block for instructors
  if (user?.role?.toUpperCase() === 'INSTRUCTOR') {
    return <Navigate to="/courses" replace />;
  }
  const [stats, setStats] = useState<StatCardProps[]>([]);
  const [revenueTrend, setRevenueTrend] = useState<any[]>([]);
  const [enrollmentMix, setEnrollmentMix] = useState<any[]>([]);
  const [topCourses, setTopCourses] = useState<any[]>([]);
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [feed, setFeed] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, txData, feedData] = await Promise.all([
          getAdminStats(),
          getRecentTransactions(),
          getAdminEnrollmentFeed()
        ]);

        // Transform backend object to StatCardProps array
        const mappedStats: StatCardProps[] = [
          {
            title: 'Total Revenue',
            value: `৳ ${(statsData?.total_revenue || 0).toLocaleString()}`,
            icon: <DollarSign className="w-6 h-6" />,
            color: 'blue',
            trend: { value: 12, isPositive: true } // Static for now
          },
          {
            title: 'Total Students',
            value: statsData?.total_students || 0,
            icon: <Users className="w-6 h-6" />,
            color: 'rose',
            trend: { value: 8, isPositive: true }
          },
          {
            title: 'Active Enrollments',
            value: statsData?.active_enrollments || 0,
            icon: <GraduationCap className="w-6 h-6" />,
            color: 'indigo'
          },
          {
            title: 'Pending Orders',
            value: statsData?.pending_orders || 0,
            icon: <Clock className="w-6 h-6" />,
            color: 'purple'
          }
        ];

        setStats(mappedStats);
        setRevenueTrend(statsData?.revenue_trend || []);
        setEnrollmentMix(statsData?.enrollment_mix || []);
        setTopCourses(statsData?.top_courses || []);
        setRecentTransactions(txData || []);
        setFeed(feedData || []);
      } catch (error) {
        console.error("Failed to load overview data:", error);
        showNotification("Failed to load dashboard data", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  /* 
  Removed early return to provide "instant" layout feel.
  DashboardStats will now show skeletons during fetch.
  */

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-slate-500 mt-1 text-sm">Welcome back, here's what's happening today.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
          Download Report
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {[...Array(4)].map((_, i) => (
             <DashboardStatSkeleton key={i} />
           ))}
        </div>
      ) : (
        <StatCardsGrid stats={stats} />
      )}

      {/* --- Visual Analytics --- */}
      {!loading && (
        <AdminCharts 
           revenueTrend={revenueTrend} 
           enrollmentMix={enrollmentMix} 
           topCourses={topCourses} 
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Recent Transactions</h2>
            <button className="text-slate-400 hover:text-slate-600">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          <DataTable<Transaction>
            columns={[
              { header: 'Order ID', accessor: 'id', className: 'font-mono text-xs' },
              { header: 'Student', accessor: 'student', className: 'font-medium' },
              {
                header: 'Amount',
                accessor: (item: Transaction) => `৳ ${item.amount.toLocaleString()}`,
                className: 'font-semibold text-slate-900'
              },
              {
                header: 'Status',
                accessor: (item: Transaction) => (
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${item.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                    item.status === 'Pending' ? 'bg-amber-50 text-amber-600' :
                      'bg-rose-50 text-rose-600'
                    }`}>
                    {item.status}
                  </span>
                )
              },
              { header: 'Date', accessor: 'date' }
            ]}
            data={recentTransactions}
          />
          <div className="p-4 bg-slate-50/50 border-t border-slate-100 text-center">
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
              View All Transactions
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">Enrollment Feed</h2>
          </div>
          <div className="flex-1 p-6 space-y-6">
            {Array.isArray(feed) && feed.map((item, idx) => (
              <m.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs ring-2 ring-white shadow-sm">
                  {item.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {item.student}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Enrolled in <span className="text-blue-600 font-medium">{item.course}</span>
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-medium">
                    {item.time}
                  </p>
                </div>
              </m.div>
            ))}
            {feed.length === 0 && <p className="text-center text-slate-400 py-4">No recent activity</p>}
          </div>
          <div className="p-4 bg-slate-50/50 border-t border-slate-100 text-center mt-auto">
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
              View Activity Log
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
