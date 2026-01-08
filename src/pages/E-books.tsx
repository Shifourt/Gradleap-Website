import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Book, Sparkles, Loader2 } from "lucide-react";
import EbookCard from "../components/EbookCard";
import { ebookService } from "../api/ebookService";

const Ebooks: React.FC = () => {
  const [ebooks, setEbooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await ebookService.getAllEbooks();
        setEbooks(data);
      } catch (err) {
        console.error("Error fetching ebooks:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Extract unique category names from the nested category objects
  const categories = useMemo(() => {
    const cats = new Set(ebooks.map((book) => book.category?.name));
    return ["All", ...Array.from(cats).filter(Boolean)];
  }, [ebooks]);

  // Filter Logic updated for nested category and thumbnail_url
  const filteredEbooks = useMemo(() => {
    return ebooks.filter((book) => {
      const matchesCategory = activeCategory === "All" || book.category?.name === activeCategory;
      const matchesSearch = 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory, ebooks]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase mb-6">
              <Sparkles size={12} /> Digital Library
            </div>
            <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
              The <span className="text-primary">E-Book</span> Vault
            </h1>
          </div>
          <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase">Available</p>
              <p className="text-xl font-black dark:text-white">{ebooks.length}</p>
            </div>
            <Book className="text-primary" size={24} />
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="relative flex-1 lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 outline-none focus:border-primary transition-all font-bold"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-xl text-xs font-black uppercase whitespace-nowrap border transition-all
                  ${activeCategory === cat 
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900" 
                    : "bg-white dark:bg-slate-900 text-slate-500 border-slate-100 dark:border-slate-800"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        {loading ? (
          <div className="flex flex-col items-center py-20">
            <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
            <p className="text-slate-400 font-bold">Loading Library...</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <AnimatePresence>
              {filteredEbooks.map((book) => (
                <motion.div key={book.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <EbookCard {...book} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Ebooks;