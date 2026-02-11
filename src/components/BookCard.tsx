import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Box, Smartphone, Check, XCircle } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { SmartImage } from './SmartImage'; // Adjust path as necessary

const BookCard = ({ 
  id, 
  title, 
  slug, 
  category, 
  author, 
  thumbnail, 
  thumbnail_url, 
  price, 
  discounted_price, 
  is_discounted,
  product_type,
  stock,
  is_in_stock
}: any) => {
  
  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);
  // Safely extract setIsOpen
  const setIsOpen = useCartStore((state: any) => state.setIsOpen); 
  const navigate = useNavigate();

  // FIXED: Safely check against the backend's exact cart item structure
  const isItemInCart = Array.isArray(cart) && cart.some(
    (item) => item.item_id === id && item.item_type === 'BOOK'
  );
  
  const imageSrc = thumbnail || thumbnail_url;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation(); 
    
    // FIXED: Only pass the ID and 'EBOOK' to match the store's expected parameters
    try {
      await addToCart(id, 'EBOOK');
      
      if (typeof setIsOpen === 'function') {
        setIsOpen(true);
      }
    } catch (error) {
      console.error("Failed to add to cart from card:", error);
    }
  };

  const handleCardClick = () => {
    navigate(`/books/${slug}`);
  };
  
  return (
    <div 
      onClick={handleCardClick}
      className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 flex flex-col h-full cursor-pointer relative"
    >
      {/* Image Section */}
      <div className="block relative aspect-[3/4] overflow-hidden bg-slate-100 dark:bg-slate-950">
        {/* ENFORCED CONDITION: SmartImage checks for 100KB limit */}
        <SmartImage 
          src={imageSrc} 
          alt={title} 
          maxSizeKB={100}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 
            ${!is_in_stock ? "opacity-50 grayscale" : ""}`} 
        />
        
        {/* Out of Stock Overlay */}
        {!is_in_stock && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/20 backdrop-blur-[2px]">
                <span className="bg-red-500 text-white px-4 py-2 rounded-xl font-black uppercase text-xs tracking-widest shadow-lg transform -rotate-12 border-2 border-white">
                    Out of Stock
                </span>
            </div>
        )}

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col items-start gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-primary shadow-sm">
              {category?.name}
            </span>

            <span className={`px-3 py-1.5 rounded-xl backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-white shadow-sm flex items-center gap-1.5
              ${product_type === "PHYSICAL" ? "bg-blue-600/90" : "bg-purple-600/90"}`}>
              {product_type === "PHYSICAL" ? <Box size={12} /> : <Smartphone size={12} />}
              {product_type}
            </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{author}</p>
            {product_type === 'PHYSICAL' && is_in_stock && stock > 0 && (
                <span className="text-[9px] font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-md uppercase tracking-tight">
                    {stock} left
                </span>
            )}
        </div>

        <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight mb-4 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50 dark:border-slate-800">
          <div className="flex flex-col">
            {is_discounted && (
              <span className="text-[10px] text-slate-400 line-through font-bold">৳{Math.round(price)}</span>
            )}
            <span className="text-xl font-black text-slate-900 dark:text-white">
              ৳{Math.round(discounted_price || price || 0)}
            </span>
          </div>
          
          <button 
            onClick={handleAddToCart}
            disabled={isItemInCart || !is_in_stock}
            className={`
              w-10 h-10 rounded-xl transition-all shadow-lg flex items-center justify-center z-10
              ${!is_in_stock 
                ? "bg-slate-100 text-slate-300 cursor-not-allowed dark:bg-slate-800 dark:text-slate-600"
                : isItemInCart 
                    ? "bg-emerald-500 text-white cursor-default scale-100" 
                    : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-primary hover:text-white active:scale-90"
              }
            `}
          >
            {!is_in_stock ? <XCircle size={18} /> : isItemInCart ? <Check size={18} strokeWidth={3} /> : <ShoppingCart size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;