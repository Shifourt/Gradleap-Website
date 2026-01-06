import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Filter, ArrowRight, LayoutGrid } from 'lucide-react';
import { MOCK_COURSES } from '../../utils/constants';
import CourseCard from '../../components/CourseCard';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/src/routes/routes';

const FeaturedCoursesSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const unique = new Set(MOCK_COURSES.map((c) => c.category));
    return ['All', ...Array.from(unique)];
  }, []);

  const filteredCourses = MOCK_COURSES.filter((course) => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-slate-50 dark:bg-slate-950 py-24 px-4 overflow-hidden relative">
      {/* Decorative Brand Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- Header & Search Bar --- */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/10"
          >
            <Sparkles size={14} /> Knowledge Hub
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-10 tracking-tight">
            Level up your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-primary to-purple-500">
              Technical Arsenal.
            </span>
          </h2>

          {/* Search "Command Center" */}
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
              <div className="hidden md:flex items-center gap-2 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-l border-slate-200 dark:border-slate-800">
                <Filter size={14} /> Filter
              </div>
            </div>
          </div>
        </div>

        {/* --- Dynamic Categories --- */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 border-2
                ${activeCategory === cat
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xl scale-105'
                    : 'bg-white dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-800 hover:border-primary hover:text-primary'
                }`}
            >
              {cat === 'All' ? '✨ All Courses' : cat}
            </button>
          ))}
        </div>

        {/* --- Courses Grid with Layout Animation --- */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredCourses.map((course) => (
              <motion.div
                layout
                key={course.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- Empty State --- */}
        {filteredCourses.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32"
          >
            <div className="bg-slate-100 dark:bg-slate-900 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-12">
              <Search size={32} className="text-slate-400" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">No Courses Found</h3>
            <p className="text-slate-500 font-medium">Try searching for something like "React" or "Python"</p>
          </motion.div>
        )}

        {/* --- Bottom CTA --- */}
        <div className="text-center mt-20 pt-10 border-t border-slate-200 dark:border-slate-800/50">
          <Link 
          to={ROUTES.COURSES}
          className="group relative inline-flex items-center gap-3 px-10 py-5 bg-primary text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary-dark transition-all shadow-xl shadow-primary/25 overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">
               View All Courses <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCoursesSection;