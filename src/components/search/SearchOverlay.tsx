import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, TrendingUp, ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
// 1. Import useLocation
import { Link, useLocation } from 'react-router-dom'; 
import { getCourses } from '../../api/courseService';
import { ebookService } from '../../api/ebookService'; 
import { ROUTES } from '@/src/routes/routes';

interface SearchOverlayProps {
  isOpen: boolean;
  query: string;
  onClose: () => void;
}

const TRENDING_TAGS = ["Python", "AI", "Digital Marketing", "Cybersecurity", "Data Science"];

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, query, onClose }) => {
  const [courseResults, setCourseResults] = useState<any[]>([]);
  const [bookResults, setBookResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  // 2. Initialize location
  const location = useLocation();

  // 3. Effect to close overlay on route change
  useEffect(() => {
    if (isOpen) {
      onClose();
    }
  }, [location.pathname]); // Fires whenever the path changes

  const getCourseUrl = (course: any) => {
    const isLive = course.course_type === "LIVE";
    return isLive 
      ? `/courses/live/${course.slug}` 
      : `/courses/recorded/${course.slug}`;
  };

  useEffect(() => {
    if (!query) {
      setCourseResults([]);
      setBookResults([]);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      
      Promise.all([
        getCourses(),
        ebookService.getAllEbooks()
      ])
        .then(([courses, books]) => {
          const filteredCourses = courses.filter((c: any) => 
            c.title.toLowerCase().includes(query.toLowerCase())
          );
          
          const filteredBooks = books.filter((b: any) => 
            b.title.toLowerCase().includes(query.toLowerCase())
          );
          
          setCourseResults(filteredCourses.slice(0, 5));
          setBookResults(filteredBooks.slice(0, 5));
        })
        .catch(err => console.error("Global search error:", err))
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const hasResults = courseResults.length > 0 || bookResults.length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[9998]"
          />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[80px] left-0 right-0 mx-auto w-[calc(100%-2rem)] max-w-4xl bg-white dark:bg-slate-950 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 z-[9999] overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="p-6">
              {query.length > 0 ? (
                <div className="space-y-6">
                   {courseResults.length > 0 && (
                     <div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-600 mb-3 flex items-center gap-2">
                          <GraduationCap className="w-3.5 h-3.5" /> Featured Courses
                        </h3>
                        <div className="space-y-1">
                          {courseResults.map(course => (
                            <ResultItem 
                              key={course.id} 
                              to={getCourseUrl(course)} 
                              title={course.title} 
                              type={course.course_type === "LIVE" ? "Live Course" : "Recorded Masterclass"}
                              onClose={onClose} 
                            />
                          ))}
                        </div>
                     </div>
                   )}

                   {bookResults.length > 0 && (
                     <div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-600 mb-3 flex items-center gap-2">
                          <BookOpen className="w-3.5 h-3.5" /> Books & Resources
                        </h3>
                        <div className="space-y-1">
                          {bookResults.map(book => (
                            <ResultItem 
                              key={book.id} 
                              to={`/ebooks/${book.slug}`} 
                              title={book.title} 
                              type="Digital E-Book"
                              onClose={onClose} 
                            />
                          ))}
                        </div>
                     </div>
                   )}

                   {!loading && !hasResults && (
                     <div className="py-12 text-center">
                        <Search className="w-8 h-8 text-slate-300 mx-auto mb-3" />
                        <p className="text-sm text-slate-500 font-medium">No matches found for "{query}"</p>
                        <p className="text-xs text-slate-400">Try checking your spelling or use different keywords.</p>
                     </div>
                   )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                      <TrendingUp className="w-3 h-3" /> Popular Right Now
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {TRENDING_TAGS.map(tag => (
                        <button 
                          key={tag} 
                          className="px-4 py-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-200"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Quick Links</h3>
                    <div className="space-y-3">
                        {/* 4. Pass onClose to QuickLinks */}
                        <QuickLink to={ROUTES.COURSES} label="Browse all Courses" onClose={onClose} />
                        <QuickLink to={ROUTES.EBOOKS} label="View Library" onClose={onClose} />
                        <QuickLink to={ROUTES.CONSULTANCY} label="Talk to an Expert" onClose={onClose} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Sub-Components ---

const ResultItem = ({ to, title, type, onClose }: { to: string, title: string, type: string, onClose: () => void }) => (
  <Link 
    to={to} 
    onClick={onClose} 
    className="flex items-center justify-between p-3.5 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl group transition-all"
  >
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
        <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600" />
      </div>
      <div>
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-blue-600 transition-colors">
          {title}
        </span>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{type}</p>
      </div>
    </div>
    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-blue-600" />
  </Link>
);

// 5. Added onClose to QuickLink props
const QuickLink = ({ to, label, onClose }: { to: string, label: string, onClose: () => void }) => (
  <Link 
    to={to} 
    onClick={onClose} // 6. Trigger onClose here
    className="flex items-center justify-between text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors"
  >
    {label} <ArrowRight className="w-3 h-3" />
  </Link>
);

export default SearchOverlay;