import React, { useState, useEffect, useMemo } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Search, Book, Sparkles, Box, Smartphone, Layers, FilterX } from "lucide-react";
import BookCard from "../../components/BookCard";
import { BookCardSkeleton } from "../../components/shared/skeletons/BookCardSkeleton";
import { bookService } from "../../api/bookService";
import { useAuth } from '../../context/AuthContext';
import { useEnrolledCourses } from '../../hooks/useEnrolledCourses';

const BooksPage: React.FC = () => {
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // ✅ NEW: Fetch user ownership data once for the whole page
  const { user } = useAuth();
  const { enrolledEbooks } = useEnrolledCourses(user);

  // Filters
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState<"ALL" | "DIGITAL" | "PHYSICAL">("ALL");

  useEffect(() => {
    // Minimum 1.5s loader for smooth UX
    const timer = new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(true);
    Promise.all([bookService.getAllBooks(), timer])
      .then(([data]) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching books:", err);
        setLoading(false);
      });
  }, []);

  // Extract unique category names
  const categories = useMemo(() => {
    const cats = new Set(books.map((book) => book.category?.name));
    return ["All", ...Array.from(cats).filter(Boolean)];
  }, [books]);

  // Filter Logic
  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      // 1. Search Filter
      const matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Category Filter
      const matchesCategory = activeCategory === "All" || book.category?.name === activeCategory;

      // 3. Product Type Filter
      const matchesType = activeType === "ALL" || book.product_type === activeType;

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [searchQuery, activeCategory, activeType, books]);

  /* 
  Removed early return to provide "instant" layout feel.
  The skeleton will now render inside the grid during fetch.
  */

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
          <m.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase mb-6 tracking-widest">
              <Sparkles size={12} /> Curated Learning Resources
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter">
              The <span className="text-primary">Book</span> Vault
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium mt-4 max-w-lg">
              Explore our collection of expert-led digital guides and physical textbooks designed to accelerate your career.
            </p>
          </m.div>

          <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900 p-5 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm shrink-0">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Total Library</p>
              <p className="text-2xl font-black dark:text-white leading-none">
                {filteredBooks.length}<span className="text-slate-300 dark:text-slate-700 mx-1">/</span>{books.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center text-primary shadow-inner">
              <Book size={24} />
            </div>
          </div>
        </div>

        {/* --- FILTERS SECTION --- */}
        <div className="flex flex-col gap-6 mb-12">

          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="relative flex-1 group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search by title, author, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-4 md:py-5 bg-slate-50 dark:bg-slate-900 rounded-[1.5rem] border border-slate-100 dark:border-slate-800 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-bold text-slate-700 dark:text-slate-200"
              />
            </div>

            {/* Product Type Toggle */}
            <div className="flex bg-slate-50 dark:bg-slate-900 p-2 rounded-[1.5rem] border border-slate-100 dark:border-slate-800 shrink-0 shadow-inner overflow-x-auto no-scrollbar">
              {[
                { label: "All", value: "ALL", icon: Layers },
                { label: "Digital", value: "DIGITAL", icon: Smartphone },
                { label: "Physical", value: "PHYSICAL", icon: Box },
              ].map((type) => (
                <button
                  key={type.value}
                  onClick={() => setActiveType(type.value as any)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap
                        ${activeType === type.value
                      ? "bg-white dark:bg-slate-800 text-primary shadow-md scale-100"
                      : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 scale-95"}`}
                >
                  <type.icon size={14} />
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Navigation */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mask-fade-right">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap border transition-all
                  ${activeCategory === cat
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 shadow-xl -translate-y-0.5"
                    : "bg-white dark:bg-slate-900 text-slate-500 border-slate-100 dark:border-slate-800 hover:border-primary/50"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* --- MAIN GRID --- */}
        <m.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10 justify-items-center"
        >
          <AnimatePresence mode="popLayout">
            {loading ? (
               // Show 8 skeletons in the grid while fetching
               [...Array(8)].map((_, i) => (
                  <BookCardSkeleton key={`skeleton-${i}`} />
               ))
            ) : filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
                <m.div
                  key={book.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: "circOut" }}
                  className="w-full max-w-[280px]"
                >
                  {/* ✅ NEW: Pass enrolledEbooks down to the card */}
                  <BookCard {...book} enrolledEbooks={enrolledEbooks} />
                </m.div>
              ))
            ) : (
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center py-32 text-center w-full"
              >
                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-300 dark:text-slate-700 mb-6">
                  <FilterX size={40} />
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">No Matches Found</h3>
                <p className="text-slate-500 mt-2 max-w-xs">Try adjusting your filters or search query to find what you're looking for.</p>
                <button
                  onClick={() => { setSearchQuery(""); setActiveCategory("All"); setActiveType("ALL") }}
                  className="mt-6 text-primary font-black uppercase text-[10px] tracking-widest hover:underline"
                >
                  Clear All Filters
                </button>
              </m.div>
            )}
          </AnimatePresence>
        </m.div>
      </div>
    </div>
  );
};

export default BooksPage;