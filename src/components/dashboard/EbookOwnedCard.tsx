import React from 'react';
import { BookOpen, Download, ExternalLink, FileText } from 'lucide-react';

const EbookOwnedCard = ({ ebook }: any) => {
  return (
    <div className="group relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-5 transition-all duration-500 hover:shadow-xl">
      <div className="flex gap-6">
        {/* Book Cover */}
        <div className="relative shrink-0">
          <img 
            src={ebook.thumbnail || ebook.image} 
            alt={ebook.title} 
            className="w-24 h-32 object-cover rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute -top-2 -right-2 bg-primary text-white p-1.5 rounded-lg shadow-lg">
            <BookOpen size={12} />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-center">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary mb-1">E-Book Edition</span>
          <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight mb-2 line-clamp-2">
            {ebook.title}
          </h3>
          
          <div className="flex flex-wrap gap-2 mt-2">
            <button 
              onClick={() => window.open(ebook.file_url || ebook.preview_url, '_blank')}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all active:scale-95"
            >
              <FileText size={14} /> Read Now
            </button>
            
            <button 
              onClick={() => window.open(ebook.file_url, '_blank')}
              className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl hover:text-primary transition-colors"
            >
              <Download size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EbookOwnedCard;