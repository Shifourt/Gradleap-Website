import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, ShoppingCart, Check, CheckCircle2, ShieldCheck, Clock, Users, X } from 'lucide-react';
import { Course } from '@/src/utils/types';
import { SmartImage } from '../../../components/SmartImage'; 
// Make sure this path points correctly to where you saved the VideoPlayer component
import VideoPlayer from '../../../components/VideoPlayer'; 

interface CourseSidebarProps {
  course: Course;
  isEnrolled: boolean;
  isItemInCart: boolean;
  handleAddToCart: () => void;
  handleBuyNow: () => void;
  selectedBatch?: any;
  setSelectedBatch?: (batch: any) => void;
}

const CourseSidebar: React.FC<CourseSidebarProps> = ({
  course, isEnrolled, isItemInCart, handleAddToCart, handleBuyNow, selectedBatch, setSelectedBatch
}) => {
  const navigate = useNavigate();
  // ✅ State to control the video popup
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const displayPrice = selectedBatch ? selectedBatch.discounted_price || selectedBatch.price : course.discounted_price;
  const originalPrice = selectedBatch ? selectedBatch.price : course.price;
  const isDiscounted = selectedBatch ? !!selectedBatch.discounted_price : course.is_discounted;

  return (
    <>
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
        
        {/* Sleek Video Preview Trigger */}
        <div 
          className="relative aspect-video group cursor-pointer bg-slate-100 dark:bg-slate-800 overflow-hidden"
          // ✅ FIX: Opens the modal instead of a new tab
          onClick={() => course.video_preview_url && setIsVideoModalOpen(true)}
        >
          <SmartImage src={course.thumbnail} alt={course.title} maxSizeKB={100} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          
          {course.video_preview_url && (
            <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center transition-all duration-300 group-hover:bg-slate-900/50">
              <div className="bg-white/90 backdrop-blur-sm text-primary px-5 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 shadow-2xl transform transition-transform duration-300 group-hover:scale-110">
                <Play size={14} fill="currentColor" /> Preview
              </div>
            </div>
          )}
        </div>

        <div className="p-6 lg:p-8">
          
          {/* Live Batch Selector */}
          {course.course_type === 'LIVE' && !isEnrolled && course.batches && course.batches.length > 0 && (
            <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 mb-2">
                <Users size={12} className="text-primary"/> Select Batch
              </label>
              <select
                className="w-full bg-transparent text-sm font-bold text-slate-900 dark:text-white outline-none cursor-pointer"
                value={selectedBatch?.id || ''}
                onChange={(e) => {
                  if (setSelectedBatch) setSelectedBatch(course.batches?.find((b: any) => b.id.toString() === e.target.value));
                }}
              >
                {course.batches.map((batch: any) => (
                  <option key={batch.id} value={batch.id} className="dark:bg-slate-900">{batch.batch_name}</option>
                ))}
              </select>
            </div>
          )}

          {/* Clean Pricing */}
          <div className="mb-8">
            {isEnrolled ? (
              <div className="flex items-center gap-2 text-emerald-500 bg-emerald-500/10 px-4 py-3 rounded-xl border border-emerald-500/20">
                <CheckCircle2 size={20} /> <span className="text-sm font-black uppercase tracking-widest">Already Enrolled</span>
              </div>
            ) : (
              <div className="flex items-baseline gap-3">
                <span className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                  ৳{Number(displayPrice || 0).toLocaleString()}
                </span>
                {isDiscounted && originalPrice && (
                  <span className="text-lg text-slate-400 line-through font-bold">৳{Number(originalPrice).toLocaleString()}</span>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {isEnrolled ? (
            <button onClick={() => navigate('/dashboard')} className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl uppercase tracking-widest text-xs transition-transform active:scale-95 shadow-xl">
              Go to Dashboard
            </button>
          ) : (
            <div className="flex flex-col gap-3">
              <button 
                onClick={handleBuyNow} disabled={course.course_type === 'LIVE' && !selectedBatch}
                className="w-full bg-primary text-white py-5 font-black rounded-2xl uppercase tracking-widest text-xs shadow-xl shadow-primary/20 transition-transform active:scale-95 disabled:opacity-50"
              >
                Enroll Now
              </button>
              <button 
                onClick={handleAddToCart} disabled={course.course_type === 'LIVE' && !selectedBatch}
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 border-2
                  ${isItemInCart ? "bg-emerald-500 border-emerald-500 text-white" : "bg-transparent border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-primary disabled:opacity-50"}`}
              >
                {isItemInCart ? <><Check size={16} /> Added to Cart</> : <><ShoppingCart size={16} /> Add to Cart</>}
              </button>
            </div>
          )}

          {/* Minimal Features List */}
          <div className="mt-8 space-y-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            <div className="flex items-center gap-3"><Clock size={16} className="text-primary" /> {course.course_type === 'LIVE' ? 'Interactive Live Sessions' : 'Full Lifetime Access'}</div>
            <div className="flex items-center gap-3"><ShieldCheck size={16} className="text-primary" /> Completion Certificate</div>
          </div>
        </div>
      </div>

      {/* 📱 MOBILE FIXED BOTTOM BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 p-4 z-50 flex items-center justify-between gap-4 pb-safe">
        {!isEnrolled && (
            <div className="flex flex-col">
              <span className="text-xl font-black text-slate-900 dark:text-white leading-none">৳{Number(displayPrice || 0).toLocaleString()}</span>
              {isDiscounted && <span className="text-[10px] text-slate-400 line-through font-bold">৳{Number(originalPrice).toLocaleString()}</span>}
            </div>
        )}
        <div className="flex-1 flex justify-end">
          {isEnrolled ? (
            <button onClick={() => navigate('/dashboard')} className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-xl uppercase tracking-widest text-[10px]">Go to Dashboard</button>
          ) : (
            <button onClick={handleBuyNow} disabled={course.course_type === 'LIVE' && !selectedBatch} className="w-full py-4 bg-primary text-white font-black rounded-xl uppercase tracking-widest text-[10px] shadow-lg disabled:opacity-50">
              Enroll Now
            </button>
          )}
        </div>
      </div>

      {/* 🎬 CINEMATIC VIDEO MODAL */}
      {isVideoModalOpen && course.video_preview_url && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
          {/* Backdrop click to close */}
          <div className="absolute inset-0 cursor-pointer" onClick={() => setIsVideoModalOpen(false)} />
          
          {/* Video Container */}
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl lg:rounded-[2rem] shadow-2xl overflow-hidden ring-1 ring-white/10 z-10 scale-in-center">
            
            {/* Close Button */}
            <button 
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 z-50 p-2.5 bg-black/50 hover:bg-rose-500 text-white rounded-full backdrop-blur-md transition-all duration-200"
            >
              <X size={20} />
            </button>
            
            {/* The provided intelligent video player */}
            <VideoPlayer videoUrl={course.video_preview_url} />
          </div>
        </div>
      )}
    </>
  );
};

export default CourseSidebar;