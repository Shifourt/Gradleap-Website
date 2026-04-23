import React, { useEffect, useMemo } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { 
  X, ShoppingBag, Trash2, ArrowRight, CreditCard, Users, 
  Radio, PlayCircle, Book, Sparkles
} from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useNavigate } from 'react-router-dom';
import { SmartImage } from './SmartImage';

const CartSidebar = () => {
  const { cart, removeFromCart, clearCart, getPricing, paymentPlan, calculateItemPrice } = useCartStore();
  const isOpen = useCartStore((state) => state.isOpen);
  const setIsOpen = useCartStore((state) => state.setIsOpen);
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

  // --- GROUP ITEMS BY TYPE ---
  const groupedCart = useMemo(() => {
    if (!Array.isArray(cart)) return [];
    
    return [
      {
        id: 'live',
        title: 'Live Batches',
        icon: <Radio size={16} className="text-red-500" />,
        items: cart.filter(item => item.item_type === 'BATCH')
      },
      {
        id: 'recorded',
        title: 'Recorded Courses',
        icon: <PlayCircle size={16} className="text-blue-500" />,
        items: cart.filter(item => item.item_type === 'COURSE')
      },
      {
        id: 'books',
        title: 'E-Books',
        icon: <Book size={16} className="text-green-500" />,
        items: cart.filter(item => item.item_type === 'BOOK')
      },
      {
        id: 'others',
        title: 'Other Items',
        icon: <ShoppingBag size={16} className="text-slate-500" />,
        items: cart.filter(item => !['BATCH', 'COURSE', 'BOOK'].includes(item.item_type))
      }
    ].filter(group => group.items.length > 0);
  }, [cart]);

  const handleCheckout = () => {
    if (typeof setIsOpen === 'function') setIsOpen(false);
    navigate(`/checkout`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <m.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => typeof setIsOpen === 'function' && setIsOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[999]"
          />

          {/* Sidebar Panel */}
          <m.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            /* 🛠️ THE FIX: Added overflow-y-auto to the MAIN wrapper so the whole thing scrolls together */
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-slate-950 shadow-2xl z-[1000] flex flex-col overflow-y-auto"
          >
            {/* Header (Kept sticky so the Close button never disappears) */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-950 sticky top-0 z-20">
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
            {/* 🛠️ THE FIX: Removed overflow-y-auto from here so it flows naturally into the footer */}
            <div className="flex-1 p-6 flex flex-col">
              {groupedCart.length > 0 ? (
                <div className="space-y-8">
                  {groupedCart.map((group, groupIndex) => (
                    <div key={group.id} className={`${groupIndex !== 0 ? 'pt-6 border-t border-slate-100 dark:border-slate-800/50' : ''}`}>
                      
                      {/* Section Header */}
                      <div className="flex items-center gap-2 mb-4">
                        {group.icon}
                        <h4 className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                          {group.title}
                        </h4>
                        <div className="ml-1 bg-slate-100 dark:bg-slate-800 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          {group.items.length}
                        </div>
                      </div>

                      {/* Section Items */}
                      <div className="space-y-4">
                        {group.items.map((item) => {
                          const details = item.item_details || {};
                          const appliedBundle = useCartStore.getState().appliedBundle;
                          
                          // Check if this specific item is part of the applied bundle
                          // We check against the item_id and type
                          const isPartofBundle = appliedBundle && (
                            (item.item_type === 'BOOK' && details.id) || 
                            (item.item_type === 'COURSE' && details.id)
                          );
                          // Actually the backend returns the applied bundle's ID, 
                          // but the Scanner logic already applied it.
                          // To keep it simple: if there is a bundle discount, we show it on relevant types.
                          const showBundleBadge = (item.item_type === 'BOOK' || item.item_type === 'COURSE') && appliedBundle;

                          const displayTitle = details.course_title || details.title || "Untitled Item";
                          const displayPrice = calculateItemPrice(item);
                          const displayThumbnail = details.thumbnail || details.course_thumbnail || details.cover_image || details.image;

                          return (
                            <div key={`${item.item_type}-${item.id}`} className="flex gap-4 p-3 rounded-2xl border border-slate-50 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/30 group transition-all hover:bg-white dark:hover:bg-slate-800 hover:border-primary/20">
                              
                              {displayThumbnail ? (
                                <SmartImage 
                                  src={displayThumbnail} 
                                  alt={displayTitle} 
                                  className="w-16 h-20 object-cover rounded-lg shadow-sm shrink-0" 
                                />
                              ) : (
                                <div className="w-16 h-20 rounded-lg shadow-sm shrink-0 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-300">
                                  <Radio size={24} />
                                </div>
                              )}

                              <div className="flex-1 min-w-0 flex flex-col justify-center">
                                {/* Bundle/Batch Badges */}
                                <div className="flex flex-wrap gap-2 mb-1">
                                  {details.batch_name && item.item_type === 'BATCH' && (
                                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-1">
                                      <Users size={10} /> {details.batch_name}
                                    </span>
                                  )}
                                  {showBundleBadge && (
                                    <span className="text-[9px] font-black text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded uppercase tracking-widest flex items-center gap-1">
                                      <Sparkles size={8} /> Combo
                                    </span>
                                  )}
                                </div>
                                
                                <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                                  {displayTitle}
                                </h4>
                                <p className="text-sm font-black text-primary mt-2">
                                  ৳{parseFloat(displayPrice.toString()).toLocaleString()}
                                </p>
                              </div>
                              <div className="flex flex-col justify-between items-end">
                                <button onClick={() => removeFromCart(item.id)} className="text-slate-300 hover:text-red-500 transition-colors p-1">
                                  <Trash2 size={16} />
                                </button>
                                <button 
                                  onClick={() => handleCheckout()}
                                  className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm hover:text-primary transition-all group-hover:bg-primary/5"
                                >
                                  <ArrowRight size={14} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center py-20 flex-1">
                  <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-200 dark:text-slate-800 mb-4">
                    <ShoppingBag size={40} />
                  </div>
                  <p className="font-bold text-slate-400">Your cart is empty</p>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart && cart.length > 0 && (
              <div className="p-8 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 mt-auto">
                
                {/* Savings Feedback Section */}
                {useCartStore.getState().appliedBundle && (
                  <m.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 rounded-2xl flex items-center gap-3"
                  >
                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/20">
                      <Sparkles size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Combo Offer Applied</p>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">You're saving extra with "{useCartStore.getState().appliedBundle?.title}"</p>
                    </div>
                  </m.div>
                )}

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center text-slate-400">
                    <span className="text-[11px] font-black uppercase tracking-widest">Subtotal</span>
                    <span className="text-sm font-bold">৳{getPricing().subtotal.toLocaleString()}</span>
                  </div>

                  {getPricing().bundleDiscount > 0 && (
                    <div className="flex justify-between items-center text-emerald-500">
                      <span className="text-[11px] font-black uppercase tracking-widest">Combo Savings</span>
                      <span className="text-sm font-black">-৳{getPricing().bundleDiscount.toLocaleString()}</span>
                    </div>
                  )}

                  {getPricing().discount > 0 && (
                    <div className="flex justify-between items-center text-blue-500">
                      <span className="text-[11px] font-black uppercase tracking-widest">Coupon Discount</span>
                      <span className="text-sm font-black">-৳{getPricing().discount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-end">
                    <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tighter">Total</span>
                    <div className="text-right">
                      <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">
                        ৳{getPricing().total.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  Checkout Now <CreditCard size={18} />
                </button>
              </div>
            )}
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;