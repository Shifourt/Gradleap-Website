import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowRight, CreditCard, Users } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useNavigate } from 'react-router-dom';
import { SmartImage } from './SmartImage';

const CartSidebar = () => {
  // FIXED: Extracted clearCart from the store
  const { isOpen, setIsOpen, cart, removeFromCart, clearCart, getTotal } = useCartStore() as any;
  const navigate = useNavigate();

  // --- PREVENT SCROLL LOGIC ---
  useEffect(() => {
    if (isOpen) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = 'hidden';
      
      return () => {
        document.body.style.overflow = originalStyle;
      };
    }
  }, [isOpen]);
  console.log("🔍 REAL CART DATA FROM BACKEND:", cart);

  const handleCheckout = () => {
    if (typeof setIsOpen === 'function') setIsOpen(false);
    navigate(`/checkout`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => typeof setIsOpen === 'function' && setIsOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[999]"
          />

          {/* Sidebar Panel */}
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-slate-950 shadow-2xl z-[1000] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-950 sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">Shopping Cart</h2>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      {Array.isArray(cart) ? cart.length : 0} items added
                    </p>
                    
                    {/* ADDED: Clear All Button */}
                    {Array.isArray(cart) && cart.length > 0 && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                        <button 
                          onClick={() => clearCart()}
                          className="text-[10px] font-black text-red-500 hover:text-red-600 uppercase tracking-widest transition-colors flex items-center gap-1"
                        >
                          Clear All
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <button 
                onClick={() => typeof setIsOpen === 'function' && setIsOpen(false)} 
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {Array.isArray(cart) && cart.map((item) => {
                
                const details = item.item_details || {};
                
                // ✅ FIXED: Mapping based on your real console output
                const displayTitle = details.course_title || details.title || details.batch_name || "Unknown Item";
                
                // ✅ FIXED: Backend isn't sending a thumbnail for batches, using a fallback
                const displayThumbnail = details.thumbnail || details.cover_image || details.course?.thumbnail;
                
                // ✅ FIXED: Using final_price or price from your console log
                const displayPrice = details.final_price || details.discounted_price || details.price || "0";

                return (
                  <div key={`${item.item_type}-${item.id}`} className="flex gap-4 p-3 rounded-2xl border border-slate-50 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/30 group">
                    <SmartImage src={displayThumbnail} alt={displayTitle} className="w-16 h-20 object-cover rounded-lg shadow-sm" />
                    <div className="flex-1 min-w-0">
                      <span className="text-[9px] font-black text-primary uppercase tracking-tighter bg-primary/5 px-2 py-0.5 rounded-md">
                        {item.item_type}
                      </span>
                      {/* ✅ NEW: Batch Name Section */}
                        {details.batch_name && (
                          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-1">
                            <Users size={10} /> {details.batch_name}
                          </span>
                        )}
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate mt-1">
                        {displayTitle}
                      </h4>
                      <p className="text-sm font-black text-slate-900 dark:text-white mt-2">
                        ৳{parseFloat(displayPrice).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex flex-col justify-between items-end">
                      <button onClick={() => removeFromCart(item.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleCheckout()}
                        className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm hover:text-primary transition-all"
                      >
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}

              {(!cart || cart.length === 0) && (
                <div className="h-full flex flex-col items-center justify-center py-20">
                  <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-200 dark:text-slate-800 mb-4">
                    <ShoppingBag size={40} />
                  </div>
                  <p className="font-bold text-slate-400">Your cart is empty</p>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart && cart.length > 0 && (
              <div className="p-8 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950">
                <div className="flex justify-between items-end mb-6">
                  <span className="text-sm font-bold text-slate-400 uppercase">Subtotal</span>
                  <div className="text-right">
                    <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">৳{getTotal().toFixed(2)}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Excluding taxes & fees</p>
                  </div>
                </div>
                
                <p className="text-[10px] text-slate-400 mb-6 leading-relaxed">
                  * Digital products are delivered instantly. Physical books may take 2-3 business days for processing.
                </p>

                <button 
                  onClick={handleCheckout}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  Checkout Now <CreditCard size={18} />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;