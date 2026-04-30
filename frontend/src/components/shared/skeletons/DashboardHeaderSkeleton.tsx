import React from 'react';
import { Shimmer } from './Shimmer';

export const DashboardHeaderSkeleton = () => (
  <div className="mb-8 p-1 relative overflow-hidden">
    <Shimmer />
    <div className="w-64 h-8 bg-slate-100 dark:bg-slate-800 rounded-xl mb-2" />
    <div className="w-48 h-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg" />
  </div>
);
