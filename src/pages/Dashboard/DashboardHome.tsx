import CourseList from "@/src/components/dashboard/CourseList";
import DashboardStats from "@/src/components/dashboard/DashboardStats";
import { useAuth } from "@/src/context/AuthContext";

import { useEnrolledCourses } from "@/src/hooks/useEnrolledCourses";
import { Loader2 } from "lucide-react";
import { useOutletContext } from "react-router-dom";

const DashboardHome = () => {
  const { user } = useAuth();
  const { activeType } = useOutletContext<{ activeType: "recorded" | "live" | "ebook" }>();
  
  const { loading, recordedCourses, liveCourses, enrolledEbooks } = useEnrolledCourses(user);

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary mb-4" size={32} />
      <p className="text-xs font-black uppercase tracking-widest text-slate-500">Syncing library...</p>
    </div>
  );

  // Determine which data to pass to the list
  const displayData = 
    activeType === "recorded" ? recordedCourses : 
    activeType === "live" ? liveCourses : 
    enrolledEbooks;

  const titles = {
    recorded: "Recorded Courses",
    live: "Live Classes",
    ebook: "My E-Book Library"
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-black tracking-tight dark:text-white">
          {titles[activeType]}
        </h1>
        <p className="text-sm text-slate-500 font-medium">
          Welcome back, {user?.name}
        </p>
      </div>

      <DashboardStats 
        recordedCount={recordedCourses.length} 
        liveCount={liveCourses.length} 
        ebookCount={enrolledEbooks.length}
      />

      <CourseList 
        type={activeType} 
        items={displayData} 
      />
    </div>
  );
};

export default DashboardHome;