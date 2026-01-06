import React, { useState } from "react";
import CourseCard from "../components/CourseCard";
import { MOCK_COURSES } from "../utils/constants"; // Ensure this path is correct
import { Search, SlidersHorizontal, Layers } from "lucide-react";

const Courses: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Simple filter logic for demonstration
  const filteredCourses = MOCK_COURSES.filter(course => 
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    course.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-12 pb-24 overflow-x-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <span className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                        <Layers className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </span>
                    <span className="text-sm font-bold tracking-wide text-purple-600 dark:text-purple-400 uppercase">
                        Self-Paced Learning
                    </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
                    Explore Recorded Courses
                </h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
                    Deep dive into specialized topics with lifetime access. Learn at your own pace with project-based curriculums.
                </p>
            </div>
        </div>

        {/* 2. SEARCH & CONTROLS */}
        <div className="sticky top-4 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-2 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-10">
          <div className="flex flex-col md:flex-row gap-2">

            {/* Search */}
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search courses (e.g., React, Django, ML)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-transparent text-slate-900 dark:text-white focus:outline-none placeholder:text-slate-400"
              />
            </div>

            <div className="hidden md:block w-px bg-slate-200 dark:bg-slate-700 my-2"></div>

            {/* Filters */}
            <div className="flex gap-2 p-1">
              <select className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-primary/20 cursor-pointer outline-none">
                <option>Sort by: Popular</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
              </select>
              
              <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center gap-2 text-sm font-medium">
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. COURSE GRID */}
        {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
                <CourseCard key={course.id} {...course} />
            ))}
            </div>
        ) : (
            <div className="text-center py-20">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">No courses found</h3>
                <p className="text-slate-500">Try adjusting your search terms.</p>
            </div>
        )}

        {/* 4. LOAD MORE */}
        <div className="mt-16 text-center">
          <button className="px-8 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            Load More Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;