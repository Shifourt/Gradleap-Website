import React, { useEffect, useState } from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { LiveCourseCard } from "../components/LiveCourseCard"; // Update path
import { getLiveClasses } from "../../api/courses.api"; // Update path
import { LiveClass } from "../utils/types"; // Update path
import { useAuth } from "../../context/AuthContext"; // Update path
import { MOCK_LIVE_CLASSES } from "../utils/constants"; // Assuming you import mock data if API fails

const LiveCourses: React.FC = () => {
  const [classes, setClasses] = useState<LiveClass[]>([]);
  const { isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulating API call with your Mock Data for demonstration
    const fetchData = async () => {
        setIsLoading(true);
        try {
            // const data = await getLiveClasses(); 
            // setClasses(data);
            
            // USING MOCK DATA FOR DEMO VISUALS:
            setTimeout(() => {
                setClasses(MOCK_LIVE_CLASSES); 
                setIsLoading(false);
            }, 500);
        } catch (error) {
            console.error(error);
            setIsLoading(false);
        }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-12 pb-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 1. PAGE HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
                <span className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </span>
                <span className="text-sm font-bold tracking-wide text-blue-600 dark:text-blue-400 uppercase">
                    Interactive Learning
                </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
              Live Classes & Workshops
            </h1>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
              Join expert-led sessions in real-time. Master new skills through direct mentorship and hands-on coding.
            </p>
          </div>

          {/* Stat / CTAs could go here */}
          <div className="hidden md:block text-right">
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{classes.length}+</p>
              <p className="text-sm text-slate-500">Active Sessions</p>
          </div>
        </div>

        {/* 2. SEARCH & FILTERS BAR */}
        <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-10 sticky top-4 z-30">
          <div className="flex flex-col md:flex-row gap-2">
            
            {/* Search Input */}
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for Python, React, Data Science..."
                className="w-full pl-12 pr-4 py-3 bg-transparent text-slate-900 dark:text-white focus:outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Separator (Desktop) */}
            <div className="hidden md:block w-px bg-slate-200 dark:bg-slate-700 my-2"></div>

            {/* Filter Buttons */}
            <div className="flex gap-2 p-1">
              <select className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-primary/20 cursor-pointer">
                <option>All Categories</option>
                <option>Backend</option>
                <option>Frontend</option>
                <option>Data Science</option>
              </select>

              <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center gap-2 text-sm font-medium">
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:inline">More Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. GRID LAYOUT */}
        {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1,2,3].map(i => (
                    <div key={i} className="h-[420px] bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse"></div>
                ))}
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classes.map((cls) => (
                <LiveCourseCard key={cls.id} liveClass={cls} />
            ))}
            </div>
        )}

        {/* 4. AUTH CTA (Unchanged but styled to match) */}
        {!isAuthenticated && (
          <div className="mt-20 relative overflow-hidden rounded-3xl bg-slate-900 dark:bg-blue-950 px-6 py-16 shadow-2xl sm:px-16 md:pt-24 lg:flex lg:gap-x-20 lg:px-24 lg:pt-0">
             <div className="mx-auto max-w-md text-center lg:mx-0 lg:flex-auto lg:py-32 lg:text-left">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Ready to start your journey?
                  <br />
                  Join the next live cohort.
                </h2>
                <p className="mt-6 text-lg leading-8 text-slate-300">
                  Create a free account to track your progress, save courses, and get notified when new live sessions begin.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6 lg:justify-start">
                  <a href="/register" className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    Get started
                  </a>
                  <a href="/login" className="text-sm font-semibold leading-6 text-white">
                    Log in <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveCourses;