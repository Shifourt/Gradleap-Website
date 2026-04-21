import React, { useEffect, useState } from 'react';
import { Sparkles, ArrowRight, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { m, AnimatePresence } from 'framer-motion';
import { bundleService } from '../api/bundleService';
import { Bundle } from '../utils/types';

interface RelatedBundleCalloutProps {
  type: 'course' | 'book';
  currentId: number | string;
  variant?: 'inline' | 'sidebar';
}

export const RelatedBundleCallout: React.FC<RelatedBundleCalloutProps> = ({ type, currentId, variant = 'inline' }) => {
  const [relatedBundles, setRelatedBundles] = useState<Bundle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBundles = async () => {
      try {
        const allBundles = await bundleService.getAllBundles();
        const filtered = allBundles.filter(bundle => {
          if (type === 'course') {
            return bundle.courses.some(c => String(c.id) === String(currentId));
          } else {
            return bundle.books.some(b => String(b.id) === String(currentId));
          }
        });
        setRelatedBundles(filtered);
      } catch (err) {
        console.error("Failed to fetch related bundles", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBundles();
  }, [type, currentId]);

  if (loading || relatedBundles.length === 0) return null;

  const mainBundle = relatedBundles[0];

  if (variant === 'sidebar') {
    return (
      <m.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] overflow-hidden shadow-sm"
      >
        <div className="bg-blue-600 p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Package size={14} className="text-blue-100" />
            <span className="text-[10px] font-black uppercase tracking-widest text-blue-100">Bundle Savings</span>
          </div>
          <h4 className="text-sm font-black leading-tight">Switch to the Combo and Save More!</h4>
        </div>
        
        <div className="p-5 space-y-4">
           <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest line-through">৳{mainBundle.total_original_price}</span>
                <span className="text-xl font-black text-slate-900 dark:text-white tracking-tighter">৳{mainBundle.bundle_price}</span>
              </div>
              <div className="bg-emerald-500 text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-lg shadow-emerald-500/20">
                SAVE {Math.round(parseFloat(mainBundle.discount_percentage))}%
              </div>
           </div>

           <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
             Get this {type} plus <span className="text-blue-600 font-bold">{mainBundle.courses.length + mainBundle.books.length - 1} more items</span> in the "{mainBundle.title}" bundle.
           </p>

           <Link
             to={`/bundles/${mainBundle.slug}`}
             className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary dark:hover:bg-primary hover:text-white transition-all shadow-xl shadow-black/5 active:scale-95"
           >
             View Combo Offer <ArrowRight size={12} />
           </Link>
        </div>
      </m.div>
    );
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-5 text-white shadow-xl shadow-blue-500/20 group"
    >
      {/* Abstract Background Decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-white/20 backdrop-blur-md p-1.5 rounded-lg">
            <Sparkles size={14} className="text-blue-200" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Bundle Offer Available</span>
        </div>

        <h4 className="text-sm font-black mb-1 leading-tight">
          Unlock more with the "{mainBundle.title}"
        </h4>
        
        <p className="text-[10px] text-blue-100/80 font-medium mb-4 leading-relaxed">
          Includes this {type} + {mainBundle.courses.length + mainBundle.books.length - 1} other premium items.
        </p>

        <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
          <div className="flex flex-col">
            <span className="text-[9px] font-bold text-blue-200/60 uppercase tracking-widest line-through">৳{mainBundle.total_original_price}</span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tighter">৳{mainBundle.bundle_price}</span>
              <span className="bg-emerald-500 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">Save {Math.round(parseFloat(mainBundle.discount_percentage))}%</span>
            </div>
          </div>

          <Link
            to={`/bundles/${mainBundle.slug}`}
            className="bg-white text-blue-600 px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-blue-50 transition-colors shadow-lg shadow-black/5 active:scale-95"
          >
            Switch to Bundle <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </m.div>
  );
};
