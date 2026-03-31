import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { m, AnimatePresence } from "framer-motion";
import { Search, Sparkles, Filter, X, SlidersHorizontal } from "lucide-react";
import { getCourses } from "../../api/courseService";
import CourseCard from "../../components/CourseCard";
import { CourseCardSkeleton } from "../../components/shared/skeletons/CourseCardSkeleton";
import { useAuth } from "../../context/AuthContext";
import { useEnrolledCourses } from "../../hooks/useEnrolledCourses";

const CoursesPage = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  // ✅ NEW: Fetch user ownership data once for the whole page
  const { user } = useAuth();
  const { recordedCourses, liveCourses } = useEnrolledCourses(user);

  const activeType = searchParams.get("type") || "all";
  const activeCategory = searchParams.get("category") || "all";
  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    // 1. Create a promise that resolves after 2 seconds
    const timer = new Promise((resolve) => setTimeout(resolve, 2000));

    // 2. Run both the API call and the timer simultaneously
    // Promise.all waits for both to finish
    setLoading(true);
    Promise.all([getCourses(), timer])
      .then(([data]) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch courses:", err);
        setLoading(false);
      });
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(courses.map((c) => c.category?.name));
    return Array.from(cats).filter(Boolean);
  }, [courses]);

  const updateParam = (key: string, value: string) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value === "all" || !value) nextParams.delete(key);
    else nextParams.set(key, value);
    setSearchParams(nextParams);
  };

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchType = activeType === "all" || course.course_type?.toLowerCase() === activeType.toLowerCase();
      const matchCategory = activeCategory === "all" || course.category?.name === activeCategory;
      const matchSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor_name?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchType && matchCategory && matchSearch;
    });
  }, [activeType, activeCategory, searchQuery, courses]);

  /* 
  Removed early return to provide "instant" layout feel.
  The skeleton will now render inside the grid during fetch.
  */

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      <header className="relative pt-20 pb-16 px-6 overflow-hidden bg-slate-900">
        <div className="max-w-7xl mx-auto relative z-10">
          <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6">
            <Sparkles size={12} /> The GradLeap Catalog
          </m.div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">
            Master the <span className="text-primary">Next Frontier.</span>
          </h1>
        </div>
      </header>

      <div className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search skill, instructor, or topic..."
              value={searchQuery}
              onChange={(e) => updateParam("search", e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:border-primary text-sm font-medium"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-12">
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-32 space-y-10">
              <div>
                <h3 className="font-black text-xs uppercase tracking-widest mb-6 flex items-center gap-2 dark:text-white">
                  <SlidersHorizontal size={14} className="text-primary" /> Mode
                </h3>
                <div className="flex flex-col gap-2">
                  {["all", "LIVE", "RECORDED"].map((type) => (
                    <button key={type} onClick={() => updateParam("type", type)} className={`text-left px-4 py-2 rounded-xl text-sm font-bold capitalize ${activeType === type ? "bg-primary text-white" : "text-slate-500"}`}>
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-black text-xs uppercase tracking-widest mb-6 flex items-center gap-2 dark:text-white">
                  <Filter size={14} className="text-primary" /> Disciplines
                </h3>
                <div className="flex flex-col gap-2">
                  <button onClick={() => updateParam("category", "all")} className={`text-left px-4 py-2 rounded-xl text-sm font-bold ${activeCategory === "all" ? "text-primary" : "text-slate-500"}`}>All</button>
                  {categories.map((cat: any) => (
                    <button key={cat} onClick={() => updateParam("category", cat)} className={`text-left px-4 py-2 rounded-xl text-sm font-bold ${activeCategory === cat ? "text-primary" : "text-slate-500"}`}>{cat}</button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <AnimatePresence mode='wait'>
              {loading ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {[...Array(6)].map((_, i) => (
                    <CourseCardSkeleton key={i} />
                  ))}
                </div>
              ) : filteredCourses.length > 0 ? (
                <m.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                >
                  {/* ✅ NEW: Passing enrolled data down to CourseCard */}
                  {filteredCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      enrolledCourses={recordedCourses}
                      enrolledBatches={liveCourses}
                    />
                  ))}
                </m.div>
              ) : (
                <div className="text-center py-20 dark:text-white font-bold">No courses found matching your criteria.</div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;