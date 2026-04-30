import React from "react";
import { Package, Sparkles, ArrowRight, BookOpen, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { SmartImage } from "./SmartImage";
import { formatCurrency } from "../utils/format";
import { Bundle } from "../utils/adminTypes";

const BundleCard = ({ bundle }: { bundle: Bundle }) => {
  // Bundles might have their own detail page or just go to checkout.
  // For now, let's treat them as special products in the shop.
  const bundleUrl = `/bundles/${bundle.slug}`;

  const courseCount = bundle.courses?.length || 0;
  const bookCount = bundle.books?.length || 0;

  return (
    <m.div
      whileHover={{ y: -6 }}
      className="group relative flex flex-col h-full bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden border border-blue-100 dark:border-blue-900/30 shadow-sm hover:shadow-[0_20px_40px_-10px_rgba(59,130,246,0.12)] transition-all duration-500"
    >
      <Link to={bundleUrl} className="flex flex-col h-full w-full">
        {/* 📸 Thumbnail Section */}
        <div className="relative aspect-[16/10] overflow-hidden bg-blue-50 dark:bg-blue-950/20">
          <SmartImage
            src={bundle.thumbnail as string}
            alt={bundle.title}
            maxSizeKB={150}
            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out"
          />

          {/* Premium "Combo" Badge */}
          <div className="absolute top-4 left-4 z-20">
            <div className="bg-blue-600 text-white px-3 py-1.5 rounded-xl border border-white/20 shadow-lg shadow-blue-600/20 flex items-center gap-1.5">
              <Sparkles size={12} className="animate-pulse" />
              <span className="text-[8px] font-black uppercase tracking-widest italic">Combo Offer</span>
            </div>
          </div>

          {/* Item Counts Overlay */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
             <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/40 backdrop-blur-md border border-white/5 text-white">
                <Package size={12} className="text-blue-400" />
                <span className="text-[8px] font-black uppercase tracking-widest">{courseCount + bookCount} Items</span>
             </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60" />
        </div>

        {/* 📝 Content Area */}
        <div className="flex flex-col flex-grow p-6">
          <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1 text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                  <BookOpen size={10} className="text-blue-500/60" /> {courseCount} Courses
              </div>
              <div className="flex items-center gap-1 text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                  <ShoppingBag size={10} className="text-amber-500/60" /> {bookCount} Books
              </div>
          </div>

          <h3 className="text-base font-black text-slate-900 dark:text-white mb-2 line-clamp-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {bundle.title}
          </h3>
          
          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 font-medium leading-relaxed">
              {bundle.description || "The ultimate learning pack curated by GradLeap experts."}
          </p>
        </div>

        {/* 💰 Footer Area */}
        <div className="px-6 pb-6 relative">
          <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/50 group-hover:border-blue-500/20 group-hover:bg-blue-50/50 dark:group-hover:bg-blue-500/5 transition-all duration-500">
            <div className="flex flex-col">
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 line-through">
                  {formatCurrency(bundle.total_original_price)}
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white tracking-tighter">
                  {formatCurrency(bundle.bundle_price)}
              </span>
            </div>
            
            <div className="flex flex-col items-end">
              <div className="bg-emerald-500 text-white px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-tighter shadow-sm mb-1">
                  Save {Math.round(bundle.discount_percentage)}%
              </div>
              <ArrowRight size={16} className="text-blue-600 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </m.div>
  );
};

export default BundleCard;
