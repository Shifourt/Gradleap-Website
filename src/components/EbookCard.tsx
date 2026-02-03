import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Box, Smartphone, Check } from 'lucide-react';
import { useCartStore } from '../store/useCartStore'; // Adjust path based on your folder structure

const EbookCard = ({ 
  id, // Ensure id is passed from parent
  title, 
  slug, 
  category, 
  author, 
  thumbnail, 
  thumbnail_url, 
  price, 
  discounted_price, 
  is_discounted,
  product_type 
}: any) => {
  
  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);
  
  // Check if this item is already in the cart
  const isItemInCart = cart.some((item) => item.id === id && item.product_type === "ebook");

  const imageSrc = thumbnail || thumbnail_url;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Stop navigation
    e.stopPropagation(); // Stop parent click events
    
    addToCart({
      id,
      title,
      slug,
      price,
      discounted_price,
      thumbnail: imageSrc,
      product_type: "ebook", // Hardcoded as ebook for this component
      quantity: 1
    });
  };
  
  return (
    <div className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 flex flex-col h-full">
      <Link to={`/ebooks/${slug}`} className="block relative aspect-[3/4] overflow-hidden">
        {/* Image */}
        <img 
          src={imageSrc} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col items-start gap-2">
            <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-primary shadow-sm">
              {category?.name}
            </span>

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
          
          <button 
            onClick={handleAddToCart}
            disabled={isItemInCart}
            className={`
              p-3 rounded-2xl transition-all shadow-lg active:scale-90 flex items-center justify-center
              ${isItemInCart 
                ? "bg-green-500 text-white cursor-default" 
                : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-primary hover:text-white"
              }
            `}
          >
            {isItemInCart ? <Check size={18} strokeWidth={3} /> : <ShoppingCart size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EbookCard;