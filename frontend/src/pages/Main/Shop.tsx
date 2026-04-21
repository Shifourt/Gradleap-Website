import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { m, AnimatePresence } from "framer-motion";
import {
  Search, Sparkles, Filter, X, SlidersHorizontal,
  Book, Monitor, LayoutGrid, ChevronRight,
  ArrowRight, FilterX, ShoppingBag, ChevronDown,
  Package, BookOpen, Layers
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
    let source = [];
    if (activeType === "books") source = books;
    else if (activeType === "courses") source = courses;
    else source = [...courses, ...books];

    return Array.from(new Set(
      source.map((item: any) => item.category?.name)
    )).filter(Boolean).sort();
  }, [courses, books, activeType]);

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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">

      {/* 🚀 ELITE E-COMMERCE HEADER */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800/60 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 h-14 md:h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 flex-1">
            {/* 🔍 Dynamic Search */}
            <div className="relative flex-1 max-w-lg group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={14} />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-1.5 bg-slate-100/50 dark:bg-slate-800/50 border border-transparent focus:bg-white dark:focus:bg-slate-800 focus:border-blue-500/30 rounded-xl outline-none text-[11px] font-medium dark:text-white transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
             <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all"
              >
                <SlidersHorizontal size={12} /> Filter
              </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-10 items-start">

          {/* ⚡ ROBUST FILTER SIDEBAR (LEFT) */}
          <aside className="hidden lg:block w-64 sticky top-24 order-1 shrink-0">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/60 p-6 shadow-sm space-y-8">
              
              {/* Type Switcher */}
              <section>
                <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 px-1">Resource Type</h4>
                <div className="space-y-1.5">
                  {[
                    { id: 'courses', label: 'Courses', icon: BookOpen },
                    { id: 'books', label: 'Library', icon: Book },
                    { id: 'bundles', label: 'Bundles', icon: Package }
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => updateParam('type', t.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all border
                        ${activeType === t.id 
                          ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                          : 'bg-slate-50 dark:bg-slate-800/50 border-transparent text-slate-500 hover:border-slate-200 dark:hover:border-slate-700'}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <t.icon size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">{t.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Categories */}
              <section>
                <div className="flex items-center justify-between mb-6 px-1">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Categories</h4>
                  {activeCategory !== 'all' && (
                    <button onClick={() => updateParam("category", "all")} className="text-[9px] font-black text-rose-500 uppercase tracking-widest underline decoration-2 underline-offset-4">Reset</button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => updateParam("category", "all")}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border
                      ${activeCategory === "all" ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 shadow-lg shadow-slate-900/10' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-800 text-slate-400 hover:text-slate-900'}`}
                  >
                    All
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => updateParam("category", cat)}
                      className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border
                        ${activeCategory === cat ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-800 text-slate-400 hover:text-slate-900'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </section>

              {/* Advanced Controls */}
              {activeType === 'courses' && (
                <section>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 px-1">Learning Mode</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {["all", "LIVE", "RECORDED"].map((mode) => (
                      <button
                        key={mode}
                        onClick={() => updateParam("mode", mode)}
                        className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all
                          ${activeMode === mode ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-transparent hover:border-slate-200'}`}
                      >
                        {mode === 'all' ? 'Any Mode' : mode}
                      </button>
                    ))}
                  </div>
                </section>
              )}

              <div className="pt-4">
                <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-3xl border border-blue-100 dark:border-blue-800/50">
                  <div className="flex items-center gap-3 text-blue-600 mb-2">
                    <Sparkles size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Premium Content</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-blue-200 font-medium leading-relaxed italic">
                    Curated learning resources verified by industry experts.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* 📦 PRODUCT GRID (CENTER/RIGHT) */}
          <div className="flex-1 order-2 lg:order-2">
            <AnimatePresence mode='wait'>
              {loading ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                  {[...Array(8)].map((_, i) => (
                    activeType === 'courses' ? <CourseCardSkeleton key={i} /> : 
                    activeType === 'books' ? <BookCardSkeleton key={i} /> : 
                    <ResourceCardSkeleton key={i} />
                  ))}
                </div>
              ) : filteredItems.length > 0 ? (
                <m.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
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
                  className="text-center py-40 bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm"
                >
                  <FilterX className="w-16 h-16 text-slate-200 mx-auto mb-6" />
                  <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase">No items match</h3>
                  <p className="text-slate-500 max-w-xs mx-auto mt-2 text-sm">Try broadening your filters or clearing your search.</p>
                  <button
                    onClick={() => setSearchParams({ type: 'courses' })}
                    className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-600/20"
                  >
                    Reset Grid
                  </button>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 📱 HIGH-FIDELITY MOBILE FILTER DRAWER */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-sm lg:hidden"
          >
            {/* Backdrop */}
            <div className="absolute inset-0" onClick={() => setMobileFiltersOpen(false)} />

            {/* Drawer Content */}
            <m.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-slate-900 shadow-2xl overflow-y-auto"
            >
              <div className="p-8 space-y-10">
                <div className="flex justify-between items-center pb-6 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">Filter Library</h3>
                  <button onClick={() => setMobileFiltersOpen(false)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                    <X size={18} />
                  </button>
                </div>

                {/* Type Selection */}
                <section>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-5">Asset Type</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {['courses', 'books', 'bundles'].map(t => (
                      <button
                        key={t}
                        onClick={() => updateParam('type', t)}
                        className={`py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border
                          ${activeType === t ? 'bg-blue-600 border-blue-600 text-white shadow-xl' : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-transparent'}`}
                      >
                        {t === 'books' ? 'Library' : t === 'bundles' ? 'Bundles' : t}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Categories */}
                <section>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-5">Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => updateParam("category", "all")}
                      className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all
                        ${activeCategory === "all" ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' : 'border-slate-200 dark:border-slate-800 text-slate-400'}`}
                    >
                      All
                    </button>
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => updateParam("category", cat)}
                        className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all
                          ${activeCategory === cat ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-200 dark:border-slate-800 text-slate-400'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </section>

                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-3xl font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl"
                >
                  View Library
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
