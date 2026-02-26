import React from 'react';
import { Book, Clock, Award, Loader2 } from 'lucide-react';
import { StatCard } from './ProfileUI';

interface LearningProgressProps {
  loading: boolean;
  totalEnrolled: number;
  liveCount: number;
  recordedCount: number;
  allEnrolledItems: any[];
}

const LearningProgress: React.FC<LearningProgressProps> = ({ 
  loading, totalEnrolled, liveCount, recordedCount, allEnrolledItems 
}) => {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard icon={Book} value={totalEnrolled} label="Enrolled" color="text-blue-500" bg="bg-blue-50 dark:bg-blue-500/10" />
        <StatCard icon={Clock} value={liveCount} label="Live Class" color="text-rose-500" bg="bg-rose-50 dark:bg-rose-500/10" />
        <StatCard icon={Award} value={recordedCount} label="Recorded" color="text-emerald-500" bg="bg-emerald-50 dark:bg-emerald-500/10" />
      </div>

      {/* Progress List */}
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
          <h3 className="font-black text-xs uppercase tracking-widest dark:text-white">Recent Learning Progress</h3>
        </div>
        
        <div className="divide-y divide-slate-50 dark:divide-slate-800">
          {loading ? (
            <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>
          ) : allEnrolledItems.length > 0 ? (
            allEnrolledItems.map((course: any) => (
              <div key={`${course.id}-${course.slug}`} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-all">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-sm text-slate-700 dark:text-slate-200">{course.title}</span>
                  <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded">65%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full rounded-full" style={{width: '65%'}} />
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-slate-500 text-xs font-bold uppercase tracking-widest">
              No active courses found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LearningProgress;