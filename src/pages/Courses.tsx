import React, { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, Filter, X, SlidersHorizontal, BookOpen } from "lucide-react";

import { MOCK_COURSES } from "../utils/constants";
import { Course } from "../utils/types";
import CourseCard from "../components/CourseCard";

const CATEGORIES = Array.from(new Set(MOCK_COURSES.map((c) => c.category)));

const CoursesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const activeType = searchParams.get("type") || "all";
  const activeCategory = searchParams.get("category") || "all";
  const searchQuery = searchParams.get("search") || "";

  const updateParam = (key: string, value: string) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value === "all" || !value) nextParams.delete(key);
    else nextParams.set(key, value);
    setSearchParams(nextParams);
  };

  const filteredCourses = useMemo(() => {
    return MOCK_COURSES.filter((course: Course) => {
      const matchType = 
        activeType === "all" || 
        (activeType === "live" && course.isLive) || 
        (activeType === "recorded" && !course.isLive);
      const matchCategory = 
        activeCategory === "all" || course.category === activeCategory;
      const matchSearch = 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
      return matchType && matchCategory && matchSearch;
    });
  }, [activeType, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      
      {/* 1. PREMIUM HEADER */}
      <header className="relative pt-20 pb-16 px-6 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
        
        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6"
          >
            <Sparkles size={12} /> The GradLeap Catalog
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter leading-none">
            Master the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Next Frontier.</span>
          </h1>
          <p className="text-slate-400 max-w-xl text-lg font-medium leading-relaxed">
            Curated paths in technology and business. Filter by live mentorship or self-paced masterclasses.
          </p>
        </div>
      </header>
      
      {/* 2. SEARCH & MOBILE FILTERS (Sticky) */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Input */}
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search skill, instructor, or topic..."
                value={searchQuery}
                onChange={(e) => updateParam("search", e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium"
              />
            </div>
            {/* Mobile Category Scroll */}
            <div className="flex md:hidden w-full overflow-x-auto gap-2 pb-2 no-scrollbar">
              <button 
                onClick={() => updateParam("category", "all")}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-tight ${activeCategory === 'all' ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}
              >
                All
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => updateParam("category", cat)}
                  className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-tight ${activeCategory === cat ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-12">
          
          {/* --- SIDEBAR FILTERS (PC) --- */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-32 space-y-10">
              
              {/* Filter by Type */}
              <div>
                <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                   <SlidersHorizontal size={16} className="text-primary" />
                   <h3 className="font-black text-xs uppercase tracking-widest">Delivery Mode</h3>
                </div>
                <div className="flex flex-col gap-2">
                  {["all", "live", "recorded"].map((type) => (
                    <button
                      key={type}
                      onClick={() => updateParam("type", type)}
                      className={`group flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                        activeType === type 
                          ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg" 
                          : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
                      }`}
                    >
                      <span className="capitalize">{type}</span>
                      {activeType === type && <motion.div layoutId="circle" className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filter by Category */}
              <div>
                <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                   <Filter size={16} className="text-primary" />
                   <h3 className="font-black text-xs uppercase tracking-widest">Categories</h3>
                </div>
                <div className="flex flex-col gap-1">
                  <button 
                    onClick={() => updateParam("category", "all")}
                    className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold transition-all ${activeCategory === 'all' ? 'text-primary' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                  >
                    ✨ All Disciplines
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => updateParam("category", cat)}
                      className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                        activeCategory === cat 
                          ? "text-primary translate-x-1" 
                          : "text-slate-500 hover:text-slate-900 dark:hover:text-white hover:translate-x-1"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* --- COURSE GRID --- */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                Showing {filteredCourses.length} results
              </span>
            </div>

            <AnimatePresence mode='wait'>
              {filteredCourses.length > 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-8"
                >
                  {filteredCourses.map((course: Course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-32 bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800"
                >
                  <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-sm mb-6">
                    <BookOpen className="text-slate-300" size={32} />
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 font-bold text-lg mb-6 tracking-tight">No courses found matching your criteria.</p>
                  <button 
                     onClick={() => setSearchParams({})}
                     className="flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-xl shadow-primary/20"
                  >
                    Reset All Filters <X size={16} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;