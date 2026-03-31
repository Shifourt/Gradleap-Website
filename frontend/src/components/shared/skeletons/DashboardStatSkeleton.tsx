import React from 'react';
import { Shimmer } from './Shimmer';

export const DashboardStatSkeleton = () => {
    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
           <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-slate-100 rounded-xl overflow-hidden relative shadow-inner">
                 <Shimmer />
              </div>
              <div className="w-12 h-6 bg-slate-100 rounded-full overflow-hidden relative">
                 <Shimmer />
              </div>
           </div>
           <div className="space-y-3">
              <div className="w-24 h-4 bg-slate-50 rounded-full overflow-hidden relative">
                 <Shimmer />
              </div>
              <div className="w-32 h-8 bg-slate-100 rounded-lg overflow-hidden relative">
                 <Shimmer />
              </div>
           </div>
        </div>
    );
};
