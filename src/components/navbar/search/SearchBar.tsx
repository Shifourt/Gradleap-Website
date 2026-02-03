// src/components/search/SearchBar.tsx

import React, { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import SearchOverlay from './SearchOverlay';

const SearchBar = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  
  return (
    <div className="relative">
      <div className={`
        relative transition-all duration-300 z-[10000]
        ${isFocused ? 'w-[350px] lg:w-[450px]' : 'w-[200px] lg:w-[280px]'}
      `}>
        <div className="relative group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder="Search courses..."
            className="w-full bg-slate-100 dark:bg-slate-900 pl-10 pr-10 py-2 rounded-full border border-transparent focus:border-blue-500/50 focus:bg-white dark:focus:bg-slate-950 outline-none text-sm transition-all shadow-sm"
          />
          {isFocused && (
            <button 
              onClick={() => { setIsFocused(false); setQuery(""); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full"
            >
              <X className="w-3.5 h-3.5 text-slate-500" />
            </button>
          )}
        </div>
      </div>

      {/* Render overlay outside the input container but within the relative parent */}
      <SearchOverlay 
        isOpen={isFocused} 
        query={query} 
        onClose={() => setIsFocused(false)} 
      />
    </div>
  );
};

export default SearchBar;