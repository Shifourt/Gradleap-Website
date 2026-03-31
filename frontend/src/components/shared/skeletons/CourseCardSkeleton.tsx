import React from 'react';
import { Shimmer } from './Shimmer';

export const CourseCardSkeleton = () => {
  return (
    <div className="relative flex flex-col h-full bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden border border-slate-100 dark:border-slate-800/50 shadow-sm">
      {/* Thumbnail Area */}
      <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <Shimmer />
        {/* Category Badge Placeholder */}
        <div className="absolute bottom-4 left-4 w-20 h-6 bg-slate-200 dark:bg-slate-700 rounded-xl overflow-hidden">
             <Shimmer />
        </div>
        {/* Type Badge Placeholder */}
        <div className="absolute bottom-4 right-4 w-16 h-6 bg-slate-200 dark:bg-slate-700 rounded-xl overflow-hidden">
             <Shimmer />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-4 h-4 rounded bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
             <Shimmer />
          </div>
          <div className="w-24 h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
             <Shimmer />
          </div>
        </div>

        <div className="w-full h-5 bg-slate-100 dark:bg-slate-800 rounded-full mb-2 overflow-hidden relative">
             <Shimmer />
        </div>
        <div className="w-2/3 h-5 bg-slate-100 dark:bg-slate-800 rounded-full mb-4 overflow-hidden relative">
             <Shimmer />
        </div>

        <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-slate-50 dark:border-slate-800">
          <div className="h-4 bg-slate-50 dark:bg-slate-800/50 rounded-full overflow-hidden relative">
             <Shimmer />
          </div>
          <div className="h-4 bg-slate-50 dark:bg-slate-800/50 rounded-full overflow-hidden relative">
             <Shimmer />
          </div>
        </div>
      </div>

      {/* Footer Area */}
      <div className="px-6 pb-6 mt-auto">
        <div className="flex items-center justify-between p-2 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-transparent dark:border-slate-800 h-16 relative overflow-hidden">
           <Shimmer />
           <div className="pl-3 space-y-2 relative z-20">
              <div className="w-16 h-2 bg-slate-200 dark:bg-slate-700 rounded-full" />
              <div className="w-24 h-4 bg-slate-200 dark:bg-slate-700 rounded-full" />
           </div>
           <div className="w-28 h-12 bg-slate-200 dark:bg-slate-700 rounded-xl mr-1 relative z-20" />
        </div>
      </div>
    </div>
  );
};
