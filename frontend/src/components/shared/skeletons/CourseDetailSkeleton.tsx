import React from 'react';
import { Shimmer } from './Shimmer';

export const CourseDetailSkeleton = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 pb-24 lg:pb-10 overflow-x-hidden">
            <div className="max-w-7xl mx-auto px-4 py-8 lg:py-20 relative overflow-hidden">
                <Shimmer />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                    {/* LEFT: Sidebar Placeholder */}
                    <div className="lg:col-span-4 w-full">
                        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 p-8 space-y-6">
                            <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-2xl w-full" />
                            <div className="space-y-3">
                                <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-xl w-full" />
                                <div className="h-10 bg-slate-50 dark:bg-slate-800/50 rounded-xl w-full" />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Content Placeholder */}
                    <div className="lg:col-span-8 w-full space-y-8">
                        <div className="space-y-4">
                            <div className="flex gap-2">
                                <div className="w-24 h-6 bg-slate-100 dark:bg-slate-800 rounded-full" />
                                <div className="w-24 h-6 bg-slate-50 dark:bg-slate-800/50 rounded-full" />
                            </div>
                            <div className="w-full h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl" />
                            <div className="w-2/3 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl" />
                        </div>

                        <div className="flex gap-8 border-b border-slate-100 dark:border-slate-800 pb-4">
                            <div className="w-20 h-4 bg-slate-100 dark:bg-slate-800 rounded-full" />
                            <div className="w-20 h-4 bg-slate-100 dark:bg-slate-800 rounded-full" />
                            <div className="w-20 h-4 bg-slate-100 dark:bg-slate-800 rounded-full" />
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-[2rem] p-10 h-64 border border-slate-100 dark:border-slate-800" />
                    </div>
                </div>
            </div>
        </div>
    );
};
