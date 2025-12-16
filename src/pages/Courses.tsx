import React from "react";
import CourseCard from "../components/CourseCard";
import { MOCK_COURSES } from "../utils/constants";
import { Search, Filter } from "lucide-react";

const Courses: React.FC = () => {
  return (
    <div className="min-h-screen bg-light dark:bg-dark pt-10 pb-24 overflow-x-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-slate-200 mb-3 transition-colors">
            Explore Courses
          </h1>
          <p className="text-muted max-w-2xl">
            Deep dive into specialized topics ranging from fundamental programming
            to advanced research methodologies.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="card p-4 sm:p-5 mb-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            {/* Search */}
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
              <input
                type="text"
                placeholder="Search for courses..."
                className="w-full pl-10 pr-4 py-3 border border-default rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-light dark:bg-dark text-gray-900 dark:text-slate-200 transition-colors"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <button className="btn-outline w-full sm:w-auto flex items-center justify-center gap-2">
                <Filter className="w-4 h-4" />
                Filters
              </button>

              <select className="btn-outline w-full sm:w-auto px-5 py-3 bg-light dark:bg-dark text-gray-900 dark:text-slate-200 transition-colors">
                <option>Sort by: Popular</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
              </select>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_COURSES.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}

          {/* Optional duplicates for UI fullness */}
          {MOCK_COURSES.map((course) => (
            <CourseCard key={`dup-${course.id}`} {...course} id={course.id + 100} />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-16 text-center">
          <button className="btn-outline px-10 py-3.5">
            Load More Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;
