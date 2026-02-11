import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  PlayCircle, ArrowRight, ShoppingCart, Check,
  Clock, CheckCircle2, ShieldCheck 
} from 'lucide-react';
import { Course } from '@/src/utils/types';
import { SmartImage } from '../../components/SmartImage'; // Adjust path as needed

interface CourseSidebarProps {
  course: Course;
  isEnrolled: boolean;
  isItemInCart: boolean;
  handleAddToCart: () => void;
  handleBuyNow: () => void;
}

const CourseSidebar: React.FC<CourseSidebarProps> = ({
  course, isEnrolled, isItemInCart, handleAddToCart, handleBuyNow
}) => {
  const navigate = useNavigate();

  return (
    <div className="sticky top-32">
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
        
        {/* Thumbnail Preview with Global 100KB Condition */}
        <div 
          className="relative aspect-video group cursor-pointer overflow-hidden" 
          onClick={() => course.video_preview_url && window.open(course.video_preview_url, '_blank')}
        >
          <SmartImage 
            src={course.thumbnail} 
            alt={course.title} 
            maxSizeKB={100}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          />
          
          {course.video_preview_url && (
            <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center transition-opacity group-hover:bg-slate-900/50">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-xl transform transition-transform group-hover:scale-110">
                <PlayCircle size={32} fill="currentColor" />
              </div>
            </div>
          )}
        </div>

        <div className="p-8">
          {/* Pricing Info */}
          <div className="flex flex-col mb-6">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">
              Total Course Fee
            </span>
            <div className="flex items-center gap-4">
              <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                ৳{Number(course.discounted_price).toLocaleString()}
              </span>
              {course.is_discounted && (
                <div className="flex flex-col">
                  <span className="text-lg text-slate-400 line-through font-bold leading-none">
                    ৳{Number(course.price).toLocaleString()}
                  </span>
                  <span className="text-emerald-500 text-[11px] font-black uppercase mt-1">
                    Save {course.discount_percentage}%
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          {isEnrolled ? (
            <Link to="/dashboard" className="flex items-center justify-center gap-3 w-full py-5 bg-emerald-500 text-white font-black rounded-2xl shadow-lg shadow-emerald-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase tracking-widest text-xs">
              Continue Learning <ArrowRight size={16} />
            </Link>
          ) : (
            <div className="space-y-3">
              <div className="flex gap-2">
                {/* ADD TO CART */}
                <button 
                  onClick={handleAddToCart}
                  className={`flex items-center justify-center gap-2 p-5 rounded-2xl transition-all uppercase tracking-widest text-[10px] font-black border-2
                    ${isItemInCart 
                      ? "bg-emerald-500 border-emerald-500 text-white" 
                      : "bg-transparent border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-primary hover:text-primary"
                    }`}
                >
                  {isItemInCart ? <Check size={18} /> : <ShoppingCart size={18} />}
                </button>

                {/* BUY NOW */}
                <button 
                  onClick={handleBuyNow}
                  className="flex-1 flex items-center justify-center gap-3 py-5 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase tracking-widest text-xs"
                >
                  Enroll Now <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Features */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-slate-50 dark:border-slate-800">
              <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Clock size={16} className="text-primary" /> Lifetime Access
              </div>
              <CheckCircle2 size={16} className="text-emerald-500" />
            </div>
            <div className="flex items-center justify-between py-3 border-b border-slate-50 dark:border-slate-800">
              <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <ShieldCheck size={16} className="text-primary" /> Certification
              </div>
              <CheckCircle2 size={16} className="text-emerald-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseSidebar;