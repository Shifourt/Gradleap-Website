import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Book, Sparkles, Box, Smartphone, Layers } from "lucide-react";
import EbookCard from "../components/EbookCard";
import { ebookService } from "../api/ebookService";
import LoadingPage from "./LoadingPage"; 

const Ebooks: React.FC = () => {
  const [ebooks, setEbooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Filters
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState<"ALL" | "DIGITAL" | "PHYSICAL">("ALL");

  useEffect(() => {
    // 1. Create the 2-second minimum timer
    const timer = new Promise((resolve) => setTimeout(resolve, 2000));
    
    // 2. Run API and Timer together
    setLoading(true);
    Promise.all([ebookService.getAllEbooks(), timer])
      .then(([data]) => {
        setEbooks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching ebooks:", err);
        setLoading(false);
      });
  }, []);

  // Extract unique category names
  const categories = useMemo(() => {
    const cats = new Set(ebooks.map((book) => book.category?.name));
    return ["All", ...Array.from(cats).filter(Boolean)];
  }, [ebooks]);

  // Filter Logic
  const filteredEbooks = useMemo(() => {
    return ebooks.filter((book) => {
      // 1. Search Filter
      const matchesSearch = 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 2. Category Filter
      const matchesCategory = activeCategory === "All" || book.category?.name === activeCategory;

      // 3. Product Type Filter (New)
      const matchesType = activeType === "ALL" || book.product_type === activeType;
      
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [searchQuery, activeCategory, activeType, ebooks]);

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase mb-6">
              <Sparkles size={12} /> Digital & Physical Library
            </div>
            <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
              The <span className="text-primary">Book</span> Vault
            </h1>
          </motion.div>
          <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase">Total Items</p>
              <p className="text-xl font-black dark:text-white">{ebooks.length}</p>
            </div>
            <Book className="text-primary" size={24} />
          </div>
        </div>

        {/* --- FILTERS SECTION --- */}
        <div className="flex flex-col gap-6 mb-12">
          
          {/* Top Row: Search + Type Toggle */}
          <div className="flex flex-col lg:flex-row gap-6">
            
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search title or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 outline-none focus:border-primary transition-all font-bold"
              />
            </div>

            {/* Type Toggle Buttons (Digital / Physical) */}
            <div className="flex bg-slate-50 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-100 dark:border-slate-800 shrink-0">
                {[
                    { label: "All", value: "ALL", icon: Layers },
                    { label: "Digital", value: "DIGITAL", icon: Smartphone },
                    { label: "Physical", value: "PHYSICAL", icon: Box },
                ].map((type) => (
                    <button
                        key={type.value}
                        onClick={() => setActiveType(type.value as any)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase transition-all
                        ${activeType === type.value 
                            ? "bg-white dark:bg-slate-800 text-primary shadow-sm" 
                            : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"}`}
                    >
                        <type.icon size={14} />
                        {type.label}
                    </button>
                ))}
            </div>
          </div>

          {/* Bottom Row: Category Pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-xl text-xs font-black uppercase whitespace-nowrap border transition-all
                  ${activeCategory === cat 
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 shadow-lg" 
                    : "bg-white dark:bg-slate-900 text-slate-500 border-slate-100 dark:border-slate-800 hover:border-primary/50"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredEbooks.length > 0 ? (
              filteredEbooks.map((book) => (
                <motion.div 
                  key={book.id} 
                  layout 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <EbookCard {...book} />
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="col-span-full text-center py-20 font-bold text-slate-400"
              >
                No books found matching your criteria.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Ebooks;