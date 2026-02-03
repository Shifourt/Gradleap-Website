// src/components/navbar/search/SearchOverlay.tsx

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, TrendingUp, ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCourses } from '../../../api/courseService';
import { ebookService } from '../../../api/ebookService'; 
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

  // --- Search Logic ---
  useEffect(() => {
    if (!query) {
      setCourseResults([]);
      setBookResults([]);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      Promise.all([getCourses(), ebookService.getAllEbooks()])
        .then(([courses, books]) => {
          // Simple client-side filtering (replace with API search if available)
          const filteredCourses = courses.filter((c: any) => 
            c.title.toLowerCase().includes(query.toLowerCase())
          );
          const filteredBooks = books.filter((b: any) => 
            b.title.toLowerCase().includes(query.toLowerCase())
          );
          setCourseResults(filteredCourses.slice(0, 5));
          setBookResults(filteredBooks.slice(0, 5));
        })
        .catch(err => console.error("Search error:", err))
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const hasResults = courseResults.length > 0 || bookResults.length > 0;

  // --- Helper to generate course URL ---
  const getCourseUrl = (course: any) => 
    course.course_type === "LIVE" 
      ? `/courses/live/${course.slug}` 
      : `/courses/recorded/${course.slug}`;

  // --- Render ---
  const overlayContent = (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP 
            Z-Index Fix: z-40 puts it BELOW the Navbar (z-50) 
            so the navbar remains interactive.
          */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 top-[0px] bg-slate-900/20 backdrop-blur-[2px] z-[40]"
          />

          {/* RESULTS PANEL 
            Positioned fixed, just below the navbar height (~80px).
            Z-Index matches backdrop or slightly higher, but still below navbar if needed.
          */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-[84px] left-0 right-0 mx-auto w-[95%] max-w-4xl z-[45]"
          >
            <div className="bg-white dark:bg-slate-950 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                
                {/* STATE: HAS QUERY */}
                {query.length > 0 ? (
                  <div className="space-y-6">
                     {/* Courses Section */}
                     {courseResults.length > 0 && (
                       <div>
                          <SectionHeader icon={<GraduationCap />} label="Featured Courses" color="text-blue-600" />
                          <div className="space-y-1">
                            {courseResults.map(course => (
                              <ResultItem 
                                key={course.id} 
                                to={getCourseUrl(course)} 
                                title={course.title} 
                                badge={course.course_type === "LIVE" ? "Live" : "Recorded"} 
                                onClose={onClose} 
                              />
                            ))}
                          </div>
                       </div>
                     )}

                     {/* Books Section */}
                     {bookResults.length > 0 && (
                       <div>
                          <SectionHeader icon={<BookOpen />} label="Books & Resources" color="text-emerald-600" />
                          <div className="space-y-1">
                            {bookResults.map(book => (
                              <ResultItem 
                                key={book.id} 
                                to={`/ebooks/${book.slug}`} 
                                title={book.title} 
                                badge="E-Book" 
                                onClose={onClose} 
                              />
                            ))}
                          </div>
                       </div>
                     )}

                     {/* No Results */}
                     {!loading && !hasResults && (
                       <div className="py-12 text-center">
                          <Search className="w-10 h-10 text-slate-200 mx-auto mb-3" />
                          <p className="text-slate-500 font-medium">No matches found for "{query}"</p>
                       </div>
                     )}
                  </div>
                ) : (
                  
                  /* STATE: EMPTY QUERY (Suggestions) */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <SectionHeader icon={<TrendingUp />} label="Popular Right Now" color="text-slate-400" />
                      <div className="flex flex-wrap gap-2 mt-3">
                        {TRENDING_TAGS.map(tag => (
                          <button key={tag} className="px-3 py-1.5 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-blue-600 hover:text-white transition-all">
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-xl border border-slate-100 dark:border-slate-800">
                      <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Quick Links</h3>
                      <div className="space-y-3">
                          <QuickLink to={ROUTES.COURSES} label="Browse all Courses" onClose={onClose} />
                          <QuickLink to={ROUTES.EBOOKS} label="View Library" onClose={onClose} />
                          <QuickLink to={ROUTES.CONSULTANCY} label="Talk to an Expert" onClose={onClose} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return createPortal(overlayContent, document.body);
};

// --- Subcomponents for Cleaner JSX ---

const SectionHeader = ({ icon, label, color }: any) => (
  <h3 className={`text-[10px] font-black uppercase tracking-widest mb-3 flex items-center gap-2 ${color}`}>
    {React.cloneElement(icon, { className: "w-3.5 h-3.5" })} {label}
  </h3>
);

const ResultItem = ({ to, title, badge, onClose }: any) => (
  <Link 
    to={to} 
    onClick={onClose} 
    className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg group transition-all"
  >
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
        <Search className="w-4 h-4" />
      </div>
      <div>
        <span className="block text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-blue-600 transition-colors">
          {title}
        </span>
        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
          {badge}
        </span>
      </div>
    </div>
    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-blue-600" />
  </Link>
);

const QuickLink = ({ to, label, onClose }: any) => (
  <Link 
    to={to} 
    onClick={onClose}
    className="flex items-center justify-between text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors"
  >
    {label} <ArrowRight className="w-3 h-3" />
  </Link>
);

export default SearchOverlay;