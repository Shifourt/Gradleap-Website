// src/components/navbar/search/SearchBar.tsx

import React, { useState, useRef } from 'react';
import { Search, X } from 'lucide-react';
import SearchOverlay from './SearchOverlay';

const SearchBar = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  
  const handleClear = () => {
    setQuery("");
    setIsFocused(false);
    inputRef.current?.blur();
  };

  return (
    <div className="relative">
      {/* Input Container */}
      <div 
        className={`
          relative transition-all duration-300 ease-in-out
          ${isFocused ? 'w-[350px] lg:w-[450px]' : 'w-[200px] lg:w-[280px]'}
        `}
      >
        <div className="relative group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder="Search courses..."
            className={`
              w-full py-2.5 pl-10 pr-10 rounded-full text-sm outline-none transition-all duration-200
              ${isFocused 
                ? 'bg-white dark:bg-slate-950 shadow-md ring-2 ring-blue-100 dark:ring-blue-900/30 border-transparent' 
                : 'bg-slate-100 dark:bg-slate-900 border border-transparent hover:border-slate-200 dark:hover:border-slate-800'}
            `}
          />
          
          {/* Clear Button */}
          {query && (
            <button 
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors"
            >
              <X className="w-3.5 h-3.5 text-slate-500" />
            </button>
          )}
        </div>
      </div>

      {/* The Overlay Portal.
         Note: We pass onClose to handle clicking the backdrop
      */}
      <SearchOverlay 
        isOpen={isFocused} 
        query={query} 
        onClose={handleClear} 
      />
    </div>
  );
};

export default SearchBar;