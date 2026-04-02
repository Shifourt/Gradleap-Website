import React from 'react';
import { Book, Clock, Award, Loader2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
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
            <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>
          ) : allEnrolledItems.length > 0 ? (
            allEnrolledItems.map((item: any) => {
              const isBatch = !!item.batch_name;
              const progress = item.progress_percentage || 0;
              const link = isBatch ? `/dashboard/batch/${item.id}` : `/dashboard/course/${item.slug}`;
              
              return (
                <div key={`${item.id}-${item.slug || item.batch_name}`} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-all group">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex flex-col">
                      <span className="font-bold text-sm text-slate-700 dark:text-slate-200 group-hover:text-primary transition-colors">
                        {item.title || item.course?.title}
                      </span>
                      {isBatch && (
                         <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 mt-1">
                           Batch: {item.name}
                         </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-1 rounded-lg">
                        {progress}%
                      </span>
                      <Link 
                        to={link}
                        className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-400 hover:text-primary transition-all opacity-0 group-hover:opacity-100"
                      >
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div 
                       className="bg-primary h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(var(--primary-rgb),0.3)]" 
                       style={{ width: `${progress}%` }} 
                    />
                  </div>
                </div>
              );
            })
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