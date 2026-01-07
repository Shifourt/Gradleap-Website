import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Book, Sparkles, LayoutGrid, Hash, X } from "lucide-react";
import EbookCard from "../components/EbookCard";
import { MOCK_EBOOKS } from "../utils/constants";

const Ebooks: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Dynamically extract categories from MOCK_EBOOKS
  const categories = useMemo(() => {
    const cats = new Set(MOCK_EBOOKS.map((book) => book.category));
    return ["All", ...Array.from(cats)];
  }, []);

  // Filter Logic
  const filteredEbooks = useMemo(() => {
    return MOCK_EBOOKS.filter((book) => {
      const matchesCategory = activeCategory === "All" || book.category === activeCategory;
      const matchesSearch = 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.isbn.includes(searchQuery);
      
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-20 pb-32 transition-colors overflow-hidden">
      
      {/* --- Section Header --- */}
      <div className="max-w-7xl mx-auto px-6 mb-16 relative">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10" />
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-primary/10"
            >
              <Sparkles size={12} /> Knowledge Vault
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter leading-none">
              Technical <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-primary to-indigo-400">
                E-Book Library.
              </span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed">
              Premium guides for engineers and researchers. Available in PDF and EPUB with lifetime updates.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-800">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Titles</p>
              <p className="text-xl font-black text-slate-900 dark:text-white">{MOCK_EBOOKS.length}</p>
            </div>
            <div className="w-px h-10 bg-slate-200 dark:bg-slate-800" />
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
              <Book size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* --- Filter & Search Command Bar --- */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex flex-col lg:flex-row gap-6 items-center">
          
          {/* Search */}
          <div className="relative w-full lg:max-w-md group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search by title, author or ISBN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none text-sm font-bold transition-all"
            />
          </div>

          {/* Categories Horizontal Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full py-2">
            <LayoutGrid size={16} className="text-slate-400 mr-2 hidden md:block" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all border
                  ${activeCategory === cat 
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xl" 
                    : "bg-white dark:bg-slate-900 text-slate-500 border-slate-100 dark:border-slate-800 hover:border-primary/50 hover:text-primary"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* --- Ebook Grid --- */}
      <div className="max-w-7xl mx-auto px-6">
        <AnimatePresence mode="popLayout">
          {filteredEbooks.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
            >
              {filteredEbooks.map((ebook) => (
                <motion.div
                  key={ebook.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <EbookCard {...ebook} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-32 text-center bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800"
            >
              <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Hash size={32} className="text-slate-300" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">No Books Found</h3>
              <p className="text-slate-500 font-medium mb-8">Try adjusting your filters or search terms.</p>
              <button 
                onClick={() => {setSearchQuery(""); setActiveCategory("All");}}
                className="px-8 py-3 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 mx-auto hover:scale-105 transition-transform"
              >
                Clear All <X size={14} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Ebooks;