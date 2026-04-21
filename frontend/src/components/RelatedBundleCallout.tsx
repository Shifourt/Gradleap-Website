import React, { useEffect, useState } from 'react';
import { Sparkles, ArrowRight, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { bundleService } from '../api/bundleService';
import { Bundle } from '../utils/types';
import { SmartImage } from './SmartImage';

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
        className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] overflow-hidden shadow-sm"
      >
        <div className="relative aspect-video">
          <SmartImage 
            src={mainBundle.thumbnail} 
            alt={mainBundle.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 bg-emerald-500 text-white text-[8px] font-black px-2 py-1 rounded-lg">
            SAVE {Math.round(parseFloat(mainBundle.discount_percentage))}%
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <h4 className="text-[11px] font-black leading-tight text-slate-800 dark:text-white mb-1 uppercase tracking-tight">Combo Offer Available</h4>
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Extra {Math.round(parseFloat(mainBundle.discount_percentage))}% Savings</span>
          </div>

          <Link
            to={`/bundles/${mainBundle.slug}`}
            className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary dark:hover:bg-primary hover:text-white transition-all shadow-xl shadow-black/5 active:scale-95"
          >
            View Bundle <ArrowRight size={12} />
          </Link>
        </div>
      </m.div>
    );
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-900 border-2 border-emerald-500/20 rounded-[2.5rem] overflow-hidden flex items-center p-3 gap-4"
    >
      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
        <SmartImage src={mainBundle.thumbnail} alt={mainBundle.title} className="w-full h-full object-cover" />
      </div>
      
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={12} className="text-emerald-500" />
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-500">Bundle Offer</span>
        </div>
        <h4 className="text-[11px] font-black text-slate-800 dark:text-white leading-tight mb-2">
          Save {Math.round(parseFloat(mainBundle.discount_percentage))}% with the "{mainBundle.title}"
        </h4>
        <Link
          to={`/bundles/${mainBundle.slug}`}
          className="text-primary font-black text-[9px] uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all"
        >
          Upgrade Now <ArrowRight size={10} />
        </Link>
      </div>
    </m.div>
  );
};
