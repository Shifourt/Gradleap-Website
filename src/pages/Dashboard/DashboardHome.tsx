import CourseList from "@/src/components/dashboard/CourseList";
import DashboardStats from "@/src/components/dashboard/DashboardStats";
import { useAuth } from "@/src/context/AuthContext";

import { useEnrolledCourses } from "@/src/hooks/useEnrolledCourses";
import { Loader2 } from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";

const DashboardHome = () => {
  const { user } = useAuth();
  const { activeType } = useOutletContext<{ activeType: "recorded" | "live" | "ebook" }>();
  
  const { loading, recordedCourses, liveCourses, enrolledEbooks } = useEnrolledCourses(user);

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary mb-4" size={32} />
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Retrieving your library...</p>
    </div>
  );

  // Source selection based on the sidebar click
  const displayData = 
    activeType === "recorded" ? recordedCourses : 
    activeType === "live" ? liveCourses : 
    enrolledEbooks;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight dark:text-white capitalize">
          {activeType === 'ebook' ? 'My Library' : `${activeType} Area`}
        </h1>
        <p className="text-slate-500 font-medium">Manage your learning and resources.</p>
      </div>

      <DashboardStats 
        recordedCount={recordedCourses.length} 
        liveCount={liveCourses.length} 
        ebookCount={enrolledEbooks.length}
      />

      {/* If API returns 0 items for this category */}
      {displayData.length === 0 ? (
        <div className="py-20 text-center bg-white dark:bg-slate-900 rounded-[3rem] border border-dashed border-slate-200 dark:border-slate-800">
           <p className="text-xs font-black uppercase tracking-widest text-slate-400">Nothing here yet.</p>
           <Link to="/courses" className="text-primary text-[10px] font-black uppercase mt-2 block hover:underline">Browse Catalog</Link>
        </div>
      ) : (
        <CourseList type={activeType} items={displayData} />
      )}
    </div>
  );
};

export default DashboardHome;