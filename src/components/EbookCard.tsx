import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

const EbookCard = ({ title, slug, category, author, thumbnail_url, price, discounted_price, is_discounted }: any) => {
  return (
    <div className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
      <Link to={`/ebooks/${slug}`}>
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <img 
            src={thumbnail_url} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-primary shadow-sm">
              {category?.name}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter mb-1">{author}</p>
          <h3 className="text-xl font-black text-slate-900 dark:text-white leading-tight mb-4 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>

          <div className="flex items-center justify-between mt-auto">
            <div className="flex flex-col">
              {is_discounted && (
                <span className="text-xs text-slate-400 line-through">{price}</span>
              )}
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                ৳{discounted_price}
              </span>
            </div>
            
            <Link 
              to={`/ebooks/${slug}`}
              className="p-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl hover:bg-primary dark:hover:bg-primary hover:text-white transition-all shadow-lg active:scale-90"
            >
              <ShoppingCart size={18} />
            </Link>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default EbookCard;