import React from 'react';
import { Shimmer } from './Shimmer';

export const DashboardChartsSkeleton = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            {/* LEFT: Activity Chart Placeholder */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col relative overflow-hidden">
                <Shimmer />
                <div className="flex items-center justify-between mb-8">
                    <div className="space-y-2">
                        <div className="w-32 h-4 bg-slate-100 dark:bg-slate-800 rounded-full" />
                        <div className="w-24 h-2 bg-slate-50 dark:bg-slate-800/50 rounded-full" />
                    </div>
                    <div className="w-24 h-8 bg-slate-50 dark:bg-slate-800 rounded-xl" />
                </div>
                <div className="flex-1 min-h-[256px] bg-slate-50 dark:bg-slate-800/30 rounded-2xl" />
            </div>

            {/* RIGHT: Distribution Chart Placeholder */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col relative overflow-hidden">
                <Shimmer />
                <div className="w-32 h-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-8" />
                <div className="flex-1 flex items-center justify-center">
                    <div className="w-40 h-40 rounded-full border-[12px] border-slate-100 dark:border-slate-800 flex items-center justify-center">
                        <div className="w-12 h-4 bg-slate-50 dark:bg-slate-800 rounded-full" />
                    </div>
                </div>
                <div className="mt-8 space-y-3">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-slate-100 dark:bg-slate-800" />
                                <div className="w-16 h-2 bg-slate-50 dark:bg-slate-800/50 rounded-full" />
                            </div>
                            <div className="w-4 h-3 bg-slate-100 dark:bg-slate-800 rounded-md" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
