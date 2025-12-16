import React, { useEffect, useState } from "react";
import { Search, Filter } from "lucide-react";
import { LiveClassCard } from "../components/LiveClassCard";
import { getLiveClasses } from "../../api/courses.api";
import { LiveClass } from "../utils/types";
import { useAuth } from "../../context/AuthContext";

const LiveCourses: React.FC = () => {
  const [classes, setClasses] = useState<LiveClass[]>([]);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    getLiveClasses().then(setClasses);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-10 pb-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Live Classes
          </h1>
          <p className="text-gray-500 max-w-2xl">
            Interact with mentors in real-time, ask questions, and join hands-on
            live workshops and bootcamps.
          </p>
        </div>

        {/* Search & Filters (same pattern as Courses & E-books) */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-gray-200 mb-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            {/* Search */}
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search live classes..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 font-medium">
                <Filter className="w-4 h-4" />
                Filters
              </button>

              <select className="w-full sm:w-auto px-5 py-3 border border-gray-200 rounded-xl text-gray-600 bg-transparent focus:outline-none font-medium">
                <option>Upcoming</option>
                <option>Enrolled</option>
                <option>Past Sessions</option>
              </select>
            </div>
          </div>
        </div>

        {/* Live Classes List */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {classes.map((cls) => (
            <LiveClassCard key={cls.id} liveClass={cls} />
          ))}
        </div>

        {/* Auth CTA */}
        {!isAuthenticated && (
          <div className="mt-16 bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Want to join a live session?
            </h3>
            <p className="text-gray-600 mb-6">
              Create an account to enroll in live workshops, bootcamps,
              and mentor-led sessions.
            </p>
            <a
              href="/register"
              className="inline-block px-8 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition"
            >
              Create Free Account
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveCourses;
