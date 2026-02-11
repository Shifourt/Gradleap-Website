import { useState } from "react";
import { useAuth } from "@/src/context/AuthContext";
import { useEnrolledCourses } from "@/src/hooks/useEnrolledCourses";
import RecordedCourseCard from "@/src/components/MyCourses/RecordedCourseCard";
import LiveOwnedCourseCard from "@/src/components/MyCourses/LiveOwnedCourseCard";
import { Loader2 } from "lucide-react";

const MyCourses = () => {
  const { user } = useAuth();
  const { loading, recordedCourses, liveCourses } = useEnrolledCourses(user);
  const [filter, setFilter] = useState<"all" | "live" | "recorded">("all");

  if (loading) return (
    <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>
  );

  const showLive = filter === 'all' || filter === 'live';
  const showRecorded = filter === 'all' || filter === 'recorded';

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
           <h1 className="text-3xl font-black tracking-tight dark:text-white">My Courses</h1>
           <p className="text-slate-500 font-medium">Access your live batches and recorded sessions.</p>
        </div>
        
        {/* Simple Filter Toggle */}
        <div className="bg-slate-100 dark:bg-slate-900 p-1 rounded-xl inline-flex self-start">
            {['all', 'live', 'recorded'].map((type) => (
                <button
                    key={type}
                    onClick={() => setFilter(type as any)}
                    className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${
                        filter === type 
                        ? 'bg-white dark:bg-slate-800 text-primary shadow-sm' 
                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                >
                    {type}
                </button>
            ))}
        </div>
      </div>

      <div className="space-y-8 animate-in fade-in duration-500">
        
        {/* Live Courses Section */}
        {showLive && liveCourses.length > 0 && (
            <div>
                {filter === 'all' && <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">Live Batches</h3>}
                {/* ✅ UPDATED: Now uses the same grid layout as recorded courses */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {liveCourses.map((course: any) => (
                        <LiveOwnedCourseCard key={course.id} live={course} />
                    ))}
                </div>
            </div>
        )}

        {/* Recorded Courses Section */}
        {showRecorded && recordedCourses.length > 0 && (
            <div>
                {filter === 'all' && <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">Recorded Courses</h3>}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recordedCourses.map((course: any) => (
                        <RecordedCourseCard key={course.id} course={course} />
                    ))}
                </div>
            </div>
        )}

        {/* Empty State */}
        {((filter === 'live' && liveCourses.length === 0) || 
          (filter === 'recorded' && recordedCourses.length === 0) ||
          (filter === 'all' && liveCourses.length === 0 && recordedCourses.length === 0)) && (
            <div className="py-20 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                <p className="text-slate-400 font-bold">No courses found in this category.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;