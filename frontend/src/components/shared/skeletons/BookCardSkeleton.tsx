import React from 'react';
import { Shimmer } from './Shimmer';

export const BookCardSkeleton = () => {
    return (
        <div className="relative group bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col h-full max-w-[280px] mx-auto w-full">
            {/* Image Section Skeleton */}
            <div className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-950 overflow-hidden">
                <Shimmer />
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20">
                    <div className="w-16 h-5 bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden relative">
                         <Shimmer />
                    </div>
                    <div className="w-12 h-5 bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden relative">
                         <Shimmer />
                    </div>
                </div>
            </div>

            {/* Content Section Skeleton */}
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <div className="w-16 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
                        <Shimmer />
                    </div>
                </div>

                <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-1.5 overflow-hidden relative">
                    <Shimmer />
                </div>
                <div className="w-2/3 h-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-6 overflow-hidden relative">
                    <Shimmer />
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50 dark:border-slate-800 h-16 relative overflow-hidden">
                    <div className="flex flex-col gap-1.5 pl-1 relative z-20">
                        <div className="w-8 h-2 bg-slate-200 dark:bg-slate-800 rounded-full" />
                        <div className="w-16 h-4 bg-slate-200 dark:bg-slate-800 rounded-full" />
                    </div>
                    <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-xl mr-1 relative z-20">
                        <Shimmer />
                    </div>
                </div>
            </div>
        </div>
    );
};
