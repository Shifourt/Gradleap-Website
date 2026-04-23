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
    const bundleItemIds = [
      ...bundle.books.map(b => b.id),
      ...bundle.courses.map(c => c.id)
    ];
    return bundleItemIds.length > 0 && bundleItemIds.every(id => 
      cart.some(item => item.item_id === id && (item.item_type === 'BOOK' || item.item_type === 'COURSE'))
    );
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
      final_price: bundle.bundle_price,
      items: [
        ...bundle.books.map(b => ({ ...b, type: 'BOOK' })),
        ...bundle.courses.map(c => ({ ...c, type: 'COURSE' }))
      ]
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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-10">
      <div className="max-w-6xl mx-auto px-4 pt-12 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* 左侧 Column: Header + Thumb + Products */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 border border-slate-100 dark:border-slate-800/60 shadow-sm">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles size={12} /> Bundle
                </span>
                <span className="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-100 dark:border-emerald-500/20">
                  Save {Math.round(parseFloat(bundle.discount_percentage))}%
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight tracking-tighter mb-4">
                {bundle.title}
              </h1>

              <div className="aspect-video w-full rounded-2xl overflow-hidden mb-6 bg-slate-100 dark:bg-slate-800">
                <SmartImage src={bundle.thumbnail} alt={bundle.title} className="w-full h-full object-cover" />
              </div>

              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                {bundle.description || "Unlock a comprehensive learning path with this curated bundle."}
              </p>

              {/* Minimal Product List */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Included in this pack</h3>
                  <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[...bundle.courses.map(c => ({ ...c, type: 'course' })), ...bundle.books.map(b => ({ ...b, type: 'book' }))].map((item: any) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-white dark:bg-slate-900">
                        <SmartImage src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-[11px] font-bold text-slate-900 dark:text-white truncate">{item.title}</h4>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          {item.type === 'course' ? (
                            <span className="text-[8px] font-black uppercase text-blue-500 flex items-center gap-1"><BookOpen size={8} /> Course</span>
                          ) : (
                            <span className="text-[8px] font-black uppercase text-amber-500 flex items-center gap-1"><ShoppingBag size={8} /> Book</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 右侧 Column: Sticky Checkout Widget */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[2.5rem] p-8 shadow-2xl shadow-blue-500/10 border border-white/5 relative overflow-hidden">
              {/* Abstract Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full -mr-16 -mt-16" />

              <div className="relative z-10 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    <span>Market Value</span>
                    <span className="line-through">৳{bundle.total_original_price}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 dark:text-blue-600 mb-1">Bundle Price</span>
                      <span className="text-4xl font-black tracking-tighter">৳{bundle.bundle_price}</span>
                    </div>
                    <div className="bg-emerald-500 text-white px-3 py-1.5 rounded-xl text-[9px] font-black uppercase">
                      -{Math.round(parseFloat(bundle.discount_percentage))}%
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleBuyNow}
                    className="w-full py-4 bg-blue-600 dark:bg-slate-900 text-white rounded-2xl text-[18px] font-black uppercase tracking-[0.2em] shadow-xl hover:shadow-blue-500/30 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    এখনই কিনুন <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={handleAddToCart}
                    disabled={isItemInCart}
                    className="w-full py-4 bg-white/10 dark:bg-slate-100 text-white dark:text-slate-900 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] border border-white/10 dark:border-slate-200 hover:bg-white/20 dark:hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                  >
                    {isItemInCart ? 'In Collection' : 'Add to Collection'}
                  </button>
                </div>

                <div className="flex items-center justify-center gap-4 pt-2">
                  <div className="flex items-center gap-1 text-[8px] font-black uppercase text-slate-500">
                    <CheckCircle size={10} className="text-emerald-500" /> Lifetime Access
                  </div>
                  <div className="w-px h-2 bg-white/10 dark:bg-slate-200" />
                  <div className="flex items-center gap-1 text-[8px] font-black uppercase text-slate-500">
                    <CheckCircle size={10} className="text-emerald-500" /> All Updates
                  </div>
                </div>
              </div>
            </div>

            {/* Minor Info Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800/60 flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-600">
                <Zap size={20} />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-tighter">One-Click Unlock</div>
                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate">Access {bundle.courses.length + bundle.books.length} items instantly</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BundleDetail;
