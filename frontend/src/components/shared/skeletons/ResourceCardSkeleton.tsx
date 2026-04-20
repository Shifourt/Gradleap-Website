import React from 'react';
import { Shimmer } from './Shimmer';

export const ResourceCardSkeleton = () => {
    return (
        <div className="relative group bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col h-full mx-auto w-full max-w-[320px]">
            {/* Image Section Skeleton */}
            <div className="relative aspect-video bg-slate-50 dark:bg-slate-950 overflow-hidden">
                <Shimmer />
                <div className="absolute top-3 left-3 z-20">
                    <div className="w-20 h-5 bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden relative">
                         <Shimmer />
                    </div>
                </div>
            </div>

            {/* Content Section Skeleton */}
            <div className="p-5 flex flex-col flex-grow">
                <div className="w-full h-5 bg-slate-100 dark:bg-slate-800 rounded-full mb-2 overflow-hidden relative">
                    <Shimmer />
                </div>
                <div className="w-3/4 h-5 bg-slate-100 dark:bg-slate-800 rounded-full mb-4 overflow-hidden relative">
                    <Shimmer />
                </div>

                <div className="space-y-2 mb-6">
                    <div className="w-full h-3 bg-slate-50 dark:bg-slate-900/50 rounded-full relative overflow-hidden">
                        <Shimmer />
                    </div>
                    <div className="w-5/6 h-3 bg-slate-50 dark:bg-slate-900/50 rounded-full relative overflow-hidden">
                        <Shimmer />
                    </div>
                </div>

                <div className="mt-auto">
                    <div className="w-full h-11 bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden relative">
                        <Shimmer />
                    </div>
                </div>
            </div>
        </div>
    );
};
