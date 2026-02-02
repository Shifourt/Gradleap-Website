import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Box, Smartphone } from 'lucide-react';

const EbookCard = ({ 
  title, 
  slug, 
  category, 
  author, 
  thumbnail, // Note: Your JSON has "thumbnail", but sometimes APIs return "thumbnail_url". I used "thumbnail" based on your JSON.
  thumbnail_url, // fallback
  price, 
  discounted_price, 
  is_discounted,
  product_type 
}: any) => {
  
  // Handle image source priority
  const imageSrc = thumbnail || thumbnail_url;
  
  return (
    <div className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 flex flex-col h-full">
      <Link to={`/ebooks/${slug}`} className="block relative aspect-[3/4] overflow-hidden">
        {/* Image */}
        <img 
          src={imageSrc} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        
        {/* Badges Container */}
        <div className="absolute top-4 left-4 flex flex-col items-start gap-2">
            {/* Category Badge */}
            <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-primary shadow-sm">
              {category?.name}
            </span>

            {/* Product Type Badge */}
            <span className={`px-3 py-1 rounded-full backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-white shadow-sm flex items-center gap-1
              ${product_type === "PHYSICAL" ? "bg-blue-600/90" : "bg-purple-600/90"}`}>
              {product_type === "PHYSICAL" ? <Box size={10} /> : <Smartphone size={10} />}
              {product_type}
            </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter mb-1">{author}</p>
        <Link to={`/ebooks/${slug}`}>
            <h3 className="text-xl font-black text-slate-900 dark:text-white leading-tight mb-4 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
            </h3>
        </Link>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            {is_discounted && (
              <span className="text-xs text-slate-400 line-through">৳{price}</span>
            )}
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              ৳{discounted_price}
            </span>
          </div>
          
          <Link 
            to={`/checkout/ebook/${slug}`}
            className="p-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl hover:bg-primary dark:hover:bg-primary hover:text-white transition-all shadow-lg active:scale-90"
          >
            <ShoppingCart size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EbookCard;