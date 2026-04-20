import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Loader2, Package, Sparkles, CheckCircle, 
  ArrowRight, BookOpen, ShoppingBag, Zap,
  ChevronRight, ShoppingCart
} from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';

// API & Context
import { bundleService } from '../../api/bundleService';
import { useAuth } from '../../context/AuthContext';
import { useCartStore } from '../../store/useCartStore';
import { formatCurrency } from '../../utils/format';
import { SmartImage } from '../../components/SmartImage';

// Types
import { Bundle } from '../../utils/types';

const BundleDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);
  const setIsOpen = useCartStore((state: any) => state.setIsOpen);

  const [bundle, setBundle] = useState<Bundle | null>(null);
  const [loading, setLoading] = useState(true);

  const isItemInCart = useMemo(() => {
    if (!bundle || !Array.isArray(cart)) return false;
    return cart.some((item) => String(item.item_id) === String(bundle.id) && item.item_type === 'BUNDLE');
  }, [cart, bundle]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!slug) return;

    const fetchBundle = async () => {
      setLoading(true);
      try {
        const data = await bundleService.getBundleBySlug(slug);
        setBundle(data);
      } catch (err) {
        console.error("Bundle Fetch Error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBundle();
  }, [slug]);

  const handleAddToCart = async () => {
    if (!bundle) return;
    const fallbackDetails = {
      title: bundle.title,
      thumbnail: bundle.thumbnail,
      price: bundle.total_original_price,
      discounted_price: bundle.bundle_price,
      final_price: bundle.bundle_price
    };

    try {
      await addToCart(bundle.id, 'BUNDLE', fallbackDetails);
      if (typeof setIsOpen === 'function') setIsOpen(true);
    } catch (error) {
      console.error("Cart error", error);
    }
  };

  const handleBuyNow = async () => {
    if (!isItemInCart) await handleAddToCart();
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Loading Combo Offer</p>
        </div>
      </div>
    );
  }

  if (!bundle) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
        <div className="text-center">
          <Package className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase">Offer Not Found</h2>
          <Link to="/shop?type=bundles" className="mt-4 inline-block text-blue-600 text-xs font-bold uppercase tracking-widest">Back to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      
      {/* 🚀 PREMIUM HERO SECTION */}
      <div className="relative bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/60 overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Content Left */}
            <div className="lg:col-span-7 space-y-8">
               <div className="flex flex-wrap items-center gap-3">
                  <div className="bg-blue-600 text-white px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 flex items-center gap-2">
                    <Sparkles size={14} />
                    Limited Time Combo
                  </div>
                  <div className="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-emerald-100 dark:border-emerald-500/20">
                    Save {Math.round(parseFloat(bundle.discount_percentage))}%
                  </div>
               </div>

               <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tighter">
                  {bundle.title}
               </h1>

               <p className="text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
                  {bundle.description || "Unlock a comprehensive learning path with this curated bundle. Get multiple premium resources for a fraction of the cost."}
               </p>

               <div className="hidden lg:flex items-center gap-12 pt-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Total Valuation</span>
                    <span className="text-2xl font-bold text-slate-400 line-through tracking-tighter italic">৳{bundle.total_original_price}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase text-blue-500 tracking-widest mb-1">Combo Price</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">৳{bundle.bundle_price}</span>
                    </div>
                  </div>
               </div>
            </div>

            {/* Visual Right */}
            <div className="lg:col-span-5 relative group">
              <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border border-white dark:border-slate-800">
                <SmartImage src={bundle.thumbnail} alt={bundle.title} className="w-full h-full object-cover" />
              </div>
              
              {/* Floating Stat Widget */}
              <m.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-6 rounded-[2rem] shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-4"
              >
                 <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600">
                    <Zap size={24} />
                 </div>
                 <div>
                    <div className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-tighter">Instant Access</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">To all {bundle.courses.length + bundle.books.length} items</div>
                 </div>
              </m.div>
            </div>
          </div>
        </div>
      </div>

      {/* 📦 COMBO BREAKDOWN */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center gap-4 mb-12">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Included Products</h2>
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bundle.courses.map((course) => (
                <div key={course.id} className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] border border-slate-100 dark:border-slate-800/60 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-video rounded-3xl overflow-hidden mb-6">
                        <SmartImage src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-500/10 text-blue-600 px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest mb-3 flex items-center gap-1.5">
                        <BookOpen size={10} /> Course
                    </div>
                    <h4 className="text-sm font-black text-slate-900 dark:text-white mb-2 leading-tight px-4">{course.title}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">by {course.instructor_name}</p>
                    <Link to={`/courses/${course.course_type?.toLowerCase()}/${course.slug}`} className="mt-auto text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-3 transition-all">
                        Preview <ArrowRight size={12} />
                    </Link>
                </div>
            ))}

            {bundle.books.map((book) => (
                <div key={book.id} className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] border border-slate-100 dark:border-slate-800/60 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-video rounded-3xl overflow-hidden mb-6">
                        <SmartImage src={book.thumbnail} alt={book.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="bg-amber-50 dark:bg-amber-500/10 text-amber-600 px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest mb-3 flex items-center gap-1.5">
                        <ShoppingBag size={10} /> Library
                    </div>
                    <h4 className="text-sm font-black text-slate-900 dark:text-white mb-2 leading-tight px-4">{book.title}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">{book.author}</p>
                    <Link to={`/books/${book.slug}`} className="mt-auto text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-3 transition-all">
                        Preview <ArrowRight size={12} />
                    </Link>
                </div>
            ))}
        </div>
      </div>

      {/* 📱 MOBILE MODAL ACTION BAR */}
      <div className="fixed lg:hidden bottom-0 left-0 right-0 z-50 p-4 pb-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-400 line-through">৳{bundle.total_original_price}</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white">৳{bundle.bundle_price}</span>
            </div>
            <div className="text-[10px] font-black uppercase text-emerald-500 bg-emerald-50 px-3 py-1.5 rounded-xl">Save {Math.round(parseFloat(bundle.discount_percentage))}%</div>
          </div>
          <div className="flex gap-3">
             <button
               onClick={handleAddToCart}
               disabled={isItemInCart}
               className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-3xl text-[11px] font-black uppercase tracking-widest active:scale-95 transition-all flex items-center justify-center gap-2"
             >
               {isItemInCart ? <><CheckCircle size={16} /> In Cart</> : <><ShoppingCart size={16} /> Add to Cart</>}
             </button>
             <button
               onClick={handleBuyNow}
               className="flex-[1.5] py-4 bg-blue-600 text-white rounded-3xl text-[11px] font-black uppercase tracking-widest active:scale-95 transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2"
             >
               Launch Pack <Zap size={16} />
             </button>
          </div>
      </div>

      {/* 🖥️ DESKTOP STICKY CALL TO ACTION */}
      <div className="hidden lg:block max-w-7xl mx-auto px-6 h-0 overflow-visible relative">
           <m.div 
             initial={{ y: 50, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             className="absolute bottom-20 right-6 w-96 bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800/60 flex flex-col gap-8"
           >
              <div className="space-y-4">
                 <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Secure Your Pack</h3>
                 <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                       <span>Market Valuation</span>
                       <span className="text-slate-300 line-through">৳{bundle.total_original_price}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-black text-emerald-500 uppercase tracking-widest italic">
                       <span>Bundle Savings</span>
                       <span>- ৳{bundle.savings}</span>
                    </div>
                    <div className="h-px bg-slate-50 dark:bg-slate-800 my-2" />
                    <div className="flex items-center justify-between">
                       <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">Combo Price</span>
                       <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter italic">৳{bundle.bundle_price}</span>
                    </div>
                 </div>
              </div>

              <div className="flex flex-col gap-3">
                  <button
                    onClick={handleBuyNow}
                    className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3"
                  >
                    Enroll Now <ArrowRight size={18} />
                  </button>
                  <button
                    onClick={handleAddToCart}
                    disabled={isItemInCart}
                    className="w-full py-5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-[2rem] text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center gap-3"
                  >
                    {isItemInCart ? 'Already in cart' : 'Add to collection'}
                  </button>
              </div>

              <div className="text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
                    <CheckCircle size={10} className="text-emerald-500" /> Lifetime access to all contents
                  </p>
              </div>
           </m.div>
      </div>

    </div>
  );
};

export default BundleDetail;
