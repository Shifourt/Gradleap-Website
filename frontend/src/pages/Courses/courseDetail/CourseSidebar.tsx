import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, ShoppingCart, Check, CheckCircle2, ShieldCheck, Clock, Users, X, Loader2, User, BookOpen, Calendar, Info, Globe, BarChart, CheckCircle } from 'lucide-react';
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
  const [paymentPlan, setPaymentPlan] = useState<'full' | 'installment'>('full');

  const currentPlanSource = (course.course_type === 'LIVE' && selectedBatch) ? selectedBatch : course;
  const canInstallment = currentPlanSource.allow_installments && currentPlanSource.installment_count > 1;
  const installmentAmount = canInstallment 
    ? (parseFloat(currentPlanSource.installment_total_price || currentPlanSource.price.toString()) / currentPlanSource.installment_count)
    : 0;

  const isDiscounted = selectedBatch
    ? (selectedBatch.discounted_price && parseFloat(selectedBatch.discounted_price) > 0)
    : course.is_discounted;

  const displayPrice = isDiscounted
    ? (selectedBatch ? selectedBatch.discounted_price : (course.discounted_price || course.price))
    : (selectedBatch ? selectedBatch.price : course.price);

  const originalPrice = selectedBatch ? selectedBatch.price : course.price;

  const trackAddToCart = () => {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'AddToCart', {
        content_name: course.title,
        content_ids: [String(course.id)],
        content_type: 'product',
        value: Number(displayPrice),
        currency: 'BDT'
      });
      console.log(`🚀 Meta Pixel: Fired AddToCart for ${course.title} @ ৳${displayPrice}`);
    }
  };

  const handleEnrollNow = () => {
    // We'll pass the plan to a navigating state or similar
    // For now, the checkout page will handle it if we store it or pass it.
    // Let's use session storage to persist the plan choice for checkout.
    if (paymentPlan === 'installment') {
      sessionStorage.setItem('selected_payment_plan', 'installment');
    } else {
      sessionStorage.removeItem('selected_payment_plan');
    }
    trackAddToCart();
    handleBuyNow();
  };

  const onAddToCartWithTrack = () => {
    trackAddToCart();
    handleAddToCart();
  };

  return (
    <>
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden sticky top-24">
        {/* Compact Header / Video Trigger */}
        <div
          className="relative aspect-video group cursor-pointer bg-slate-100 overflow-hidden"
          onClick={() => course.video_preview_url && setIsVideoModalOpen(true)}
        >
          <SmartImage src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute top-4 left-4 z-40">
             <div className="px-3 py-1.5 rounded-xl bg-primary text-white font-black uppercase text-[8px] tracking-[0.2em] shadow-xl">
               {course.category?.name || "Premium"}
             </div>
          </div>
          {course.video_preview_url && (
            <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/40 flex items-center justify-center transition-all">
              <div className="w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-primary shadow-xl transform group-hover:scale-110 transition-transform">
                <Play size={20} fill="currentColor" className="ml-1" />
              </div>
            </div>
          )}
        </div>

        <div className="p-5">
          {/* Pricing & Enrollment State */}
          <div className="flex items-center justify-between mb-4">
            {isEnrolled ? (
              <div className="w-full flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100">
                <CheckCircle2 size={16} /> <span className="text-[10px] font-black uppercase tracking-wider">Already Enrolled</span>
              </div>
            ) : (
              <div className="flex flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">
                    ৳{Number(displayPrice || 0).toLocaleString()}
                  </span>
                  {isDiscounted && originalPrice && (
                    <span className="text-sm text-slate-400 line-through font-bold">৳{Number(originalPrice).toLocaleString()}</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {!isEnrolled && (
            <div className="space-y-4">
              {/* Split Batch Selector - Simple */}
              {course.course_type === 'LIVE' && course.batches && course.batches.length > 0 && (
                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <Users size={14} className="text-slate-400" />
                  <select
                    className="flex-1 bg-transparent text-[11px] font-bold text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
                    value={selectedBatch?.id || ''}
                    onChange={(e) => {
                      if (setSelectedBatch) setSelectedBatch(course.batches?.find((b: any) => b.id.toString() === e.target.value));
                    }}
                  >
                    {course.batches.map((batch: any) => (
                      <option key={batch.id} value={batch.id}>{batch.batch_name}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Installments - Compact */}
              {canInstallment && (
                <div className="p-3 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="text-[9px] font-black uppercase tracking-widest text-blue-600">Payment Plan</span>
                    <div className="flex bg-white dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                      <button onClick={() => setPaymentPlan('full')} className={`px-2 py-1 rounded-md text-[8px] font-black uppercase transition-all ${paymentPlan === 'full' ? 'bg-primary text-white' : 'text-slate-400'}`}>Full</button>
                      <button onClick={() => setPaymentPlan('installment')} className={`px-2 py-1 rounded-md text-[8px] font-black uppercase transition-all ${paymentPlan === 'installment' ? 'bg-primary text-white' : 'text-slate-400'}`}>Part</button>
                    </div>
                  </div>
                  {paymentPlan === 'installment' ? (
                    <div className="text-center">
                      <div className="text-lg font-black text-slate-900 dark:text-blue-100">৳{installmentAmount.toLocaleString()}<span className="text-[9px] font-bold text-slate-400 ml-1">/mo</span></div>
                      <div className="text-[8px] font-bold text-blue-500 uppercase tracking-tighter mt-0.5">
                        {currentPlanSource.installment_count} Mo • ৳{parseFloat(currentPlanSource.installment_total_price || currentPlanSource.price.toString()).toLocaleString()} Total
                      </div>
                    </div>
                  ) : (
                    <div className="text-[8px] text-slate-400 font-bold uppercase tracking-wider text-center leading-tight">Pay full for lifetime access</div>
                  )}
                </div>
              )}

              {/* Action Block */}
              <div className="grid grid-cols-1 gap-2 pt-2">
                <button
                  onClick={handleEnrollNow} disabled={course.course_type === 'LIVE' && !selectedBatch}
                  className="w-full bg-primary text-white py-4 font-black rounded-2xl uppercase tracking-widest text-[11px] shadow-lg shadow-primary/10 transition-transform active:scale-[0.98] disabled:opacity-50"
                >
                  Buy Now
                </button>
                <button
                  onClick={onAddToCartWithTrack} disabled={course.course_type === 'LIVE' && !selectedBatch}
                  className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 border
                    ${isItemInCart ? "bg-emerald-500 border-emerald-500 text-white" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"}`}
                >
                  {isItemInCart ? <><Check size={14} /> In Cart</> : <><ShoppingCart size={14} /> Add to Cart</>}
                </button>
              </div>
            </div>
          )}

          {isEnrolled && (
            <button onClick={() => navigate('/dashboard')} className="w-full py-4 mt-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl uppercase tracking-widest text-[10px] transition-transform active:scale-95">
              Access Course
            </button>
          )}

          {/* Icon Features - Micro */}
          <div className="mt-6 flex items-center justify-around text-[9px] font-black text-slate-400 uppercase tracking-widest border-t border-slate-50 dark:border-slate-800/50 pt-4">
            <div className="flex flex-col items-center gap-1.5"><Clock size={14} className="text-primary" /> <span>{course.course_type === 'LIVE' ? 'LIVE' : 'LIFETIME'}</span></div>
            <div className="flex flex-col items-center gap-1.5"><ShieldCheck size={14} className="text-primary" /> <span>CERTIFIED</span></div>
            <div className="flex flex-col items-center gap-1.5"><Users size={14} className="text-primary" /> <span>{course.course_type === 'LIVE' ? 'BATCH' : 'OPEN'}</span></div>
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
            <button onClick={handleEnrollNow} disabled={course.course_type === 'LIVE' && !selectedBatch} className="w-full py-4 bg-primary text-white font-black rounded-xl uppercase tracking-widest text-[10px] shadow-lg disabled:opacity-50">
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
