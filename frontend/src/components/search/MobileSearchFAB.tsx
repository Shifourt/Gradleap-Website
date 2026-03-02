import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import SearchOverlay from './SearchOverlay';

const MobileSearchFAB = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  const handleClose = () => {
    setIsSearchOpen(false);
    setQuery("");
  };

  return (
    <>
      <AnimatePresence>
        {!isSearchOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSearchOpen(true)}
            className="fixed bottom-8 right-8 z-[9000] group md:hidden"
          >
            <div className="relative flex items-center justify-center w-14 h-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full shadow-2xl border border-white/10 dark:border-slate-800 backdrop-blur-sm overflow-hidden transition-all duration-300 group-hover:w-40">
              
              <div className="absolute transition-opacity duration-300 group-hover:opacity-0">
                <Search size={24} />
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap px-4">
                <span className="text-[10px] font-black uppercase tracking-widest">Search</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSearchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-0 left-0 right-0 h-[80px] bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 z-[10001] flex items-center px-4 shadow-sm"
            >
              <div className="relative w-full max-w-lg mx-auto flex items-center gap-3">
                <Search className="w-5 h-5 text-blue-600" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What do you want to learn?"
                  className="flex-1 bg-transparent text-lg font-medium text-slate-800 dark:text-slate-100 placeholder:text-slate-400 outline-none"
                />
                <button 
                  onClick={handleClose}
                  className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full active:scale-95 transition-transform"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
            </motion.div>

            <SearchOverlay 
              isOpen={true} 
              query={query} 
              onClose={handleClose} 
            />
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileSearchFAB;