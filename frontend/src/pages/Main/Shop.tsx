import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { m, AnimatePresence } from "framer-motion";
import {
  Search, Sparkles, Filter, X, SlidersHorizontal,
  Book, Monitor, LayoutGrid, ChevronRight,
  ArrowRight, FilterX, ShoppingBag, ChevronDown
} from "lucide-react";
import { getCourses } from "../../api/courseService";
import { bookService } from "../../api/bookService";
import { getResources } from "../../api/resourceService";
import { bundleService } from "../../api/bundleService";
import CourseCard from "../../components/CourseCard";
import BookCard from "../../components/BookCard";
import ResourceCard from "../../components/ResourceCard";
import BundleCard from "../../components/BundleCard";
import { CourseCardSkeleton } from "../../components/shared/skeletons/CourseCardSkeleton";
import { BookCardSkeleton } from "../../components/shared/skeletons/BookCardSkeleton";
import { ResourceCardSkeleton } from "../../components/shared/skeletons/ResourceCardSkeleton";
import { useAuth } from "../../context/AuthContext";
import { useEnrolledCourses } from "../../hooks/useEnrolledCourses";
import { ShopItem, Category } from "../../types/shop";

// 🚀 CUSTOM DEBOUNCE HOOK FOR PROFESSIONAL SEARCH
const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

const Shop = () => {
  const [courses, setCourses] = useState<ShopItem[]>([]);
  const [books, setBooks] = useState<ShopItem[]>([]);
  const [resources, setResources] = useState<ShopItem[]>([]);
  const [bundles, setBundles] = useState<ShopItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { user } = useAuth();
  const { recordedCourses, liveCourses, enrolledEbooks } = useEnrolledCourses(user);

  const activeType = searchParams.get("type") || "courses";
  const activeCategory = searchParams.get("category") || "all";
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const debouncedSearch = useDebounce(searchTerm, 300);
  const activeMode = searchParams.get("mode") || "all";

  useEffect(() => {
    const nextParams = new URLSearchParams(searchParams);
    const currentSearch = nextParams.get("search") || "";
    
    if (debouncedSearch === currentSearch) return;

    if (!debouncedSearch) nextParams.delete("search");
    else nextParams.set("search", debouncedSearch);
    
    setSearchParams(nextParams, { replace: true });
  }, [debouncedSearch, setSearchParams]);

  useEffect(() => {
    const fetchShopData = async () => {
      setLoading(true);
      try {
        const [courseData, bookData, resourceData, bundleData] = await Promise.all([
          getCourses(),
          bookService.getAllBooks(),
          getResources(),
          bundleService.getAllBundles()
        ]);
        setCourses(courseData.map(c => ({ ...c, shopType: 'course' } as ShopItem)));
        setBooks(bookData.map(b => ({ ...b, shopType: 'book' } as ShopItem)));
        setResources(resourceData.map(r => ({ ...r, shopType: 'resource' } as ShopItem)));
        setBundles(bundleData.map(b => ({ ...b, shopType: 'bundle' } as ShopItem)));
      } catch (err) {
        console.error("Shop Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchShopData();
  }, []);

  const categories = useMemo(() => {
    return Array.from(new Set([
      ...courses.map((c: any) => c.category?.name),
      ...books.map((b: any) => b.category?.name)
    ])).filter(Boolean).sort();
  }, [courses, books]);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (!value || value === "all") params.delete(key);
    else params.set(key, value);
    setSearchParams(params, { replace: true });
  };

  const filteredItems = useMemo(() => {
    const term = debouncedSearch.toLowerCase();
    
    const items = [
      ...(activeType === "books" || activeType === "resources" || activeType === "bundles" ? [] : courses),
      ...(activeType === "courses" || activeType === "resources" || activeType === "bundles" ? [] : books),
      ...(activeType === "courses" || activeType === "books" || activeType === "bundles" ? [] : resources),
      ...(activeType === "courses" || activeType === "books" || activeType === "resources" ? [] : bundles)
    ];

    return items.filter(item => {
      const matchCategory = activeCategory === "all" || (item as any).category?.name === activeCategory;
      const matchSearch = item.title.toLowerCase().includes(term) || 
                          (item.shopType === 'course' ? (item as any).instructor_name : (item as any).author)?.toLowerCase().includes(term);
      const matchMode = item.shopType === 'book' || activeMode === "all" || (item as any).course_type?.toUpperCase() === activeMode.toUpperCase();
      
      return matchCategory && matchSearch && matchMode;
    }).sort((a, b) => a.title.localeCompare(b.title));
  }, [activeType, activeCategory, debouncedSearch, activeMode, courses, books]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors selection:bg-blue-100 dark:selection:bg-blue-900/40">

      {/* 🚀 ULTRA-CLEAN COMPACT FILTER BAR */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl border-b border-slate-100 dark:border-slate-800/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center gap-3 md:gap-4">
          
          {/* Main Search - Refined width */}
          <div className="relative flex-1 group">
            <Search className="absolute left-3.5 md:left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={14} />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 md:pl-11 pr-4 py-2 md:py-2.5 bg-slate-100/50 dark:bg-slate-900/50 border border-transparent focus:bg-white dark:focus:bg-slate-900 focus:border-blue-500/30 rounded-full outline-none text-[11px] md:text-xs font-semibold dark:text-white transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-1.5 md:gap-2">
            {/* Desktop Only Dropdowns */}
            <div className="hidden md:flex items-center gap-2">
              <div className="flex bg-slate-100 dark:bg-slate-900/50 p-1 rounded-full border border-slate-200/50 dark:border-slate-800/50">
                {['courses', 'books', 'resources', 'bundles'].map(t => (
                  <button
                    key={t}
                    onClick={() => updateParam('type', t)}
                    className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all
                      ${activeType === t ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    {t === 'books' ? 'Library' : t === 'bundles' ? 'Combo Offers' : t}
                  </button>
                ))}
              </div>

              <div className="relative group">
                <select
                  value={activeCategory}
                  onChange={(e) => updateParam("category", e.target.value)}
                  className="appearance-none bg-slate-100 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 px-5 pr-10 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 outline-none hover:border-blue-500/30 transition-all cursor-pointer"
                >
                  <option value="all">Categories</option>
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" size={12} />
              </div>

              {activeType === 'courses' && (
                <div className="relative group">
                  <select
                    value={activeMode}
                    onChange={(e) => updateParam("mode", e.target.value)}
                    className="appearance-none bg-slate-100 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 px-5 pr-10 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 outline-none hover:border-blue-500/30 transition-all cursor-pointer"
                  >
                    <option value="all">Class Mode</option>
                    <option value="LIVE">Live Classes</option>
                    <option value="RECORDED">Recorded</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" size={12} />
                </div>
              )}
            </div>

            {/* Mobile/Tablet Filter Trigger */}
            <button
               onClick={() => setMobileFiltersOpen(true)}
               className="md:hidden flex items-center gap-2 p-2 md:p-2.5 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 active:scale-90 transition-transform"
            >
              <SlidersHorizontal size={16} />
              { (activeCategory !== 'all' || activeMode !== 'all') && (
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
              )}
            </button>

            {/* Reset Icon */}
            {(searchTerm || activeCategory !== 'all' || activeMode !== 'all') && (
              <button
                onClick={() => { 
                  setSearchTerm("");
                  setSearchParams({ type: activeType }); 
                }}
                className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-full hover:bg-rose-500 hover:text-white transition-all active:scale-90"
                title="Reset Filters"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <main>
          <AnimatePresence mode='wait'>
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
                {[...Array(8)].map((_, i) => (
                  activeType === 'courses' ? <CourseCardSkeleton key={i} /> : 
                  activeType === 'books' ? <BookCardSkeleton key={i} /> : 
                  <ResourceCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredItems.length > 0 ? (
              <m.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12"
              >
                {filteredItems.map((item) => (
                  item.shopType === 'course' ? (
                    <CourseCard
                      key={`course-${item.id}`}
                      course={item}
                      enrolledCourses={recordedCourses}
                      enrolledBatches={liveCourses}
                    />
                  ) : item.shopType === 'book' ? (
                    <BookCard
                      key={`book-${item.id}`}
                      {...item}
                      enrolledEbooks={enrolledEbooks}
                    />
                  ) : item.shopType === 'bundle' ? (
                    <BundleCard key={`bundle-${item.id}`} bundle={item as any} />
                  ) : (
                    <ResourceCard
                      key={`resource-${item.id}`}
                      {...item}
                    />
                  )
                ))}
              </m.div>
            ) : (
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-40 bg-slate-50 dark:bg-slate-900/40 rounded-[4rem] border-2 border-dashed border-slate-200 dark:border-slate-800"
              >
                <FilterX className="w-16 h-16 text-slate-300 mx-auto mb-6" />
                <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">No results found</h3>
                <p className="text-slate-500 font-medium max-w-sm mx-auto mt-2 text-sm">We couldn't find any resources matching your precise search criteria. Try using different keywords or broadening your filters.</p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSearchParams({ type: activeType });
                  }}
                  className="mt-8 px-10 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl active:scale-95 transition-all"
                >
                  Clear search filters
                </button>
              </m.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* 📱 MOBILE FILTER DRAWER */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md md:hidden"
          >
             <m.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute bottom-0 left-0 right-0 max-h-[85vh] bg-white dark:bg-slate-950 rounded-t-[3rem] p-8 pb-12 shadow-2xl overflow-y-auto overflow-x-hidden"
            >
              <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mx-auto mb-8" />
              
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">Refine Search</h3>
                <button onClick={() => setMobileFiltersOpen(false)} className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-10">
                {/* Content Type */}
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-5 text-center">I am looking for</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {['courses', 'books', 'resources', 'bundles'].map(t => (
                      <button
                        key={t}
                        onClick={() => updateParam('type', t)}
                        className={`py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all
                          ${activeType === t ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'bg-slate-50 dark:bg-slate-900 text-slate-400'}`}
                      >
                        {t === 'books' ? 'Library' : t === 'bundles' ? 'Combo Offers' : t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-5 text-center">Knowledge Disciplines</h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      onClick={() => updateParam("category", "all")}
                      className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all
                        ${activeCategory === "all" ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' : 'border-slate-200 dark:border-slate-800 text-slate-400'}`}
                    >
                      All Topics
                    </button>
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => updateParam("category", cat)}
                        className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all
                          ${activeCategory === cat ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'border-slate-200 dark:border-slate-800 text-slate-400'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Class Mode */}
                {activeType === 'courses' && (
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-5 text-center">Session Type</h4>
                    <div className="flex justify-center gap-2">
                      {["all", "LIVE", "RECORDED"].map((mode) => (
                        <button
                          key={mode}
                          onClick={() => updateParam("mode", mode)}
                          className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all
                            ${activeMode === mode ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'border-slate-200 dark:border-slate-800 text-slate-400'}`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-3xl font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl mt-12"
                >
                  Show Results
                </button>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Shop;
