import React from "react";
import { Search, Filter, Book } from "lucide-react";
import EbookCard from "../components/EbookCard";
import { MOCK_EBOOKS } from "../utils/constants";

const Ebooks: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-12 pb-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2 text-primary font-bold uppercase tracking-widest text-xs">
              <Book className="w-4 h-4" /> GradLeap Library
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
              Technical E-Books
            </h1>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl text-lg">
              Curated guides for developers and researchers. Downloadable in PDF and EPUB formats.
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-12 flex flex-col md:flex-row gap-2">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by title, author or ISBN..."
                className="w-full pl-12 pr-4 py-3 bg-transparent text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
            <div className="flex gap-2">
              <button className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl font-medium flex items-center gap-2">
                <Filter className="w-4 h-4" /> Filters
              </button>
            </div>
        </div>

        {/* Ebook Grid - 4 columns for books */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {MOCK_EBOOKS.map((ebook) => (
            <EbookCard key={ebook.id} {...ebook} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ebooks;