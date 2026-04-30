import { Loader2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import InstructorDashboard from "./Instructor/InstructorDashboard";
import DashboardStats from "@/src/components/dashboard/DashboardStats";
import DashboardCharts from "@/src/components/dashboard/DashboardCharts";
import { useAuth } from "@/src/context/AuthContext";
import { useEnrolledCourses } from "@/src/hooks/useEnrolledCourses";
import { DashboardStatSkeleton } from "@/src/components/shared/skeletons/DashboardStatSkeleton";
import { DashboardChartsSkeleton } from "@/src/components/shared/skeletons/DashboardChartsSkeleton";
import { DashboardHeaderSkeleton } from "@/src/components/shared/skeletons/DashboardHeaderSkeleton";
import { m, AnimatePresence } from "framer-motion";

const DashboardHome = () => {
  const { user } = useAuth();
  const { loading, recordedCourses, liveCourses, enrolledEbooks } = useEnrolledCourses(user);
  const userRole = user?.role?.toUpperCase() || 'STUDENT';

  if (loading) return (
    <m.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="space-y-8"
    >
      <DashboardHeaderSkeleton />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardStatSkeleton />
        <DashboardStatSkeleton />
        <DashboardStatSkeleton />
      </div>
      <DashboardChartsSkeleton />
    </m.div>
  );

  // 👨‍🏫 INSTRUCTOR VIEW
  if (userRole === 'INSTRUCTOR') {
    return <InstructorDashboard />;
  }

  // 🎓 STUDENT VIEW (Existing)
  return (
    <>
      <div className="mb-8 p-1">
        <h1 className="text-3xl font-black tracking-tight dark:text-white">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-slate-500 font-medium">Here is your learning overview.</p>
      </div>

      <DashboardStats
        recordedCount={recordedCourses.length}
        liveCount={liveCourses.length}
        ebookCount={enrolledEbooks.length}
      />

      <DashboardCharts
        recordedCount={recordedCourses.length}
        liveCount={liveCourses.length}
        ebookCount={enrolledEbooks.length}
        enrollments={[...recordedCourses, ...liveCourses]}
      />

      {/* Quick Actions / Recent (Optional Placeholder) */}
      <div className="mt-8 bg-primary/5 rounded-3xl p-8 border border-primary/10">
        <h3 className="text-xl font-bold text-primary mb-2">Ready to learn?</h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md">Jump back into your courses or explore your library.</p>
        <div className="flex gap-4">
          <Link to="/dashboard/courses" className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2">
            Go to Courses <ArrowRight size={16} />
          </Link>
          <Link to="/dashboard/library" className="px-6 py-3 bg-white dark:bg-slate-900 text-slate-700 dark:text-white rounded-xl font-bold text-sm shadow-sm border border-slate-200 dark:border-slate-800 hover:border-primary transition-colors">
            View Library
          </Link>
        </div>
      </div>
    </>
  );
};

export default DashboardHome;