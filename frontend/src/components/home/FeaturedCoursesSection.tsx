import React, { useState, useMemo, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { getCourses } from '../../api/courseService'; 
import CourseCard from '../../components/CourseCard';
import { CourseCardSkeleton } from '../../components/shared/skeletons/CourseCardSkeleton';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';
import { useAuth } from '../../context/AuthContext';
import { useEnrolledCourses } from '../../hooks/useEnrolledCourses';

const FeaturedCoursesSection = () => {
  const [allCourses, setAllCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // ✅ Only fetch ownership if user is logged in
  const { user } = useAuth();
  const enrollmentData = useEnrolledCourses(user?.id ? user : null);
  const recordedCourses = user ? enrollmentData.recordedCourses : [];
  const liveCourses = user ? enrollmentData.liveCourses : [];
  const enrollmentLoading = user ? enrollmentData.loading : false;

  // 1. Fetch ALL real data first
  useEffect(() => {
    getCourses()
      .then((data) => {
        setAllCourses(data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  // 🛡️ OWNERSHIP CHECK HELPER
  const isOwned = (course: any) => {
    if (!user) return false;
    
    const targetId = String(course.id);
    const isLive = course.course_type === "LIVE";
    
    if (isLive) {
      return Array.isArray(liveCourses) && liveCourses.some((item: any) => 
        String(item.batch?.course?.id) === targetId || 
        String(item.course?.id) === targetId || 
        item.batch?.course_title === course.title
      );
    } else {
      return Array.isArray(recordedCourses) && recordedCourses.some((item: any) => 
        String(item.course?.id) === targetId || 
        String(item.id) === targetId || 
        item.course?.title === course.title
      );
    }
  };

  // 2. Filter Logic (Unowned -> Category -> Search -> Top 6)
  const filteredCourses = useMemo(() => {
    // Step A: Remove courses the user already owns
    const unownedCourses = allCourses.filter(course => !isOwned(course));

    // Step B: Apply Category & Search Filters
    const searchFiltered = unownedCourses.filter((course) => {
      const matchesCategory = activeCategory === 'All' || course.category?.name === activeCategory;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    // Step C: Prioritize Featured Courses, then slice to a maximum of 6
    const featured = searchFiltered.filter((c: any) => c.is_featured);
    return featured.length > 0 ? featured.slice(0, 6) : searchFiltered.slice(0, 6);
    
  }, [allCourses, activeCategory, searchQuery, user, liveCourses, recordedCourses]);

  // 3. Extract unique category names from the unowned courses
  const categories = useMemo(() => {
    // We only want to show categories that actually have unowned courses
    const availableCourses = allCourses.filter(course => !isOwned(course));
    const unique = new Set(availableCourses.map((c) => c.category?.name).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [allCourses, user, liveCourses, recordedCourses]);

  return (
    <section className="py-24 px-4 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- Header --- */}
        <div className="flex flex-col items-center text-center mb-16">
          <m.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/10"
          >
            <Sparkles size={14} /> Knowledge Hub
          </m.div>
          
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-10 tracking-tight">
            Transform your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-primary to-purple-500">
              Ambition into expertise.
            </span>
          </h2>

          <div className="relative w-full max-w-2xl group">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
            <div className="relative flex items-center bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-full p-2 shadow-2xl focus-within:border-primary transition-all">
              <div className="pl-6 text-slate-400">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="Search for your next career break..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent py-3 px-4 text-slate-900 dark:text-white outline-none font-medium placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* --- Categories --- */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat: any) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 border-2
                ${activeCategory === cat
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xl scale-105'
                    : 'bg-white dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-800 hover:border-primary hover:text-primary'
                }`}
            >
              {cat === 'All' ? '✨ Featured' : cat}
            </button>
          ))}
        </div>

        {/* --- Loading State --- */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <CourseCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            <m.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode='popLayout'>
                {filteredCourses.map((course) => (
                  <m.div
                    layout
                    key={course.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* ✅ Passed enrolled data just in case the Card expects it */}
                    <CourseCard 
                      course={course} 
                      enrolledCourses={recordedCourses}
                      enrolledBatches={liveCourses}
                    />
                  </m.div>
                ))}
              </AnimatePresence>
            </m.div>

            {filteredCourses.length === 0 && (
              <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-32">
                <div className="bg-slate-100 dark:bg-slate-900 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Search size={32} className="text-slate-400" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">No Courses Found</h3>
                <p className="text-slate-500 font-medium">Try a different category or you've unlocked everything here!</p>
              </m.div>
            )}
          </>
        )}

        {/* --- Bottom CTA --- */}
        <div className="text-center mt-20 pt-10 border-t border-slate-200 dark:border-slate-800/50">
          <Link 
            to={ROUTES.COURSES}
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 dark:hover:bg-white dark:hover:text-slate-900 transition-all shadow-xl shadow-primary/25 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
               Explore Full Catalog <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCoursesSection;