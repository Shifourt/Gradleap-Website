import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Added Link
import { ShoppingCart, Box, Smartphone, Check, XCircle, BookOpen } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { SmartImage } from './SmartImage';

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
  is_in_stock,
  enrolledEbooks = []
}: any) => {

  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const cart = useCartStore((state) => state.cart);
  const setIsOpen = useCartStore((state: any) => state.setIsOpen);
  const navigate = useNavigate();

  const cartItem = Array.isArray(cart) && cart.find(
    (item) => String(item.item_id) === String(id) && item.item_type === 'BOOK'
  );
  const isItemInCart = !!cartItem;

  const isOwnedEbook = useMemo(() => {
    if (product_type !== 'DIGITAL' || !Array.isArray(enrolledEbooks)) return false;

    const targetId = String(id);
    return enrolledEbooks.some((item: any) =>
      String(item.id) === targetId ||
      String(item.book?.id) === targetId ||
      String(item.book_id) === targetId ||
      String(item.item_details?.id) === targetId
    );
  }, [id, product_type, enrolledEbooks]);

  const imageSrc = thumbnail || thumbnail_url;

  // Handles the button click specifically
  const handleActionClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Prevents the parent <Link> from triggering

    if (isOwnedEbook) {
      navigate('/dashboard');
      return;
    }

    if (isItemInCart && cartItem) {
      try {
        await removeFromCart(cartItem.id);
      } catch (error) {
        console.error("Failed to remove from cart:", error);
      }
      return;
    }

    try {
      const fallbackDetails = {
        title,
        thumbnail: imageSrc,
        price,
        discounted_price,
        product_type
      };
      
      await addToCart(id, 'BOOK', fallbackDetails);
      if (typeof setIsOpen === 'function') {
        setIsOpen(true);
      }
    } catch (error) {
      console.error("Failed to add to cart:", error);
    }
  };

  return (
    <Link
      to={`/books/${slug}`}
      className="group bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col h-full relative max-w-[280px] mx-auto block no-underline"
    >
      {/* Image Section */}
      <div className="block relative aspect-[4/5] overflow-hidden bg-slate-50 dark:bg-slate-950">
        <SmartImage
          src={imageSrc}
          alt={title}
          maxSizeKB={100}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 
            ${!is_in_stock && !isOwnedEbook ? "opacity-40 grayscale" : ""}`}
        />

        {!is_in_stock && !isOwnedEbook && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 backdrop-blur-[1px]">
            <span className="bg-red-500 text-white px-3 py-1 rounded-lg font-black uppercase text-[10px] tracking-tighter border-2 border-white">
              Out of Stock
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
          <span className="px-2 py-1 rounded-lg bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-[8px] font-black uppercase tracking-widest text-primary shadow-sm">
            {category?.name}
          </span>

          <span className={`px-2 py-1 rounded-lg backdrop-blur-md text-[8px] font-black uppercase tracking-widest text-white shadow-sm flex items-center gap-1
              ${product_type === "PHYSICAL" ? "bg-blue-600/90" : "bg-purple-600/90"}`}>
            {product_type === "PHYSICAL" ? <Box size={10} /> : <Smartphone size={10} />}
            {product_type}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-0.5">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight truncate max-w-[70%]">{author}</p>
          {product_type === 'PHYSICAL' && is_in_stock && stock > 0 && stock <= 10 && (
            <span className="text-[8px] font-black text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded uppercase">
              {stock} left
            </span>
          )}
        </div>

        <h3 className="text-sm font-black text-slate-800 dark:text-white leading-tight mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-50 dark:border-slate-800">
          <div className="flex flex-col">
            {is_discounted && (
              <span className="text-[9px] text-slate-400 line-through font-bold">৳{Math.round(price)}</span>
            )}
            <span className="text-base font-black text-slate-900 dark:text-white">
              {isOwnedEbook ? "Owned" : `৳${Math.round(is_discounted ? (discounted_price || 0) : (price || 0))}`}
            </span>
          </div>

          <button
            onClick={handleActionClick}
            disabled={!is_in_stock && !isOwnedEbook}
            title={isOwnedEbook ? "Read Book" : isItemInCart ? "Remove from Cart" : "Add to Cart"}
            className={`
              w-9 h-9 rounded-xl transition-all flex items-center justify-center z-20
              ${isOwnedEbook
                ? "bg-emerald-500 text-white hover:bg-emerald-600 hover:scale-105 shadow-md shadow-emerald-500/20"
                : !is_in_stock
                  ? "bg-slate-100 text-slate-300 cursor-not-allowed dark:bg-slate-800 dark:text-slate-600"
                  : isItemInCart
                    ? "bg-rose-500 text-white hover:bg-rose-600 active:scale-95 shadow-md shadow-rose-500/20"
                    : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-primary hover:text-white active:scale-95 shadow-md hover:shadow-primary/20"
              }
            `}
          >
            {isOwnedEbook ? (
              <BookOpen size={16} />
            ) : !is_in_stock ? (
              <XCircle size={16} />
            ) : isItemInCart ? (
              <XCircle size={16} strokeWidth={2.5} />
            ) : (
              <ShoppingCart size={16} />
            )}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;