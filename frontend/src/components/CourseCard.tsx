import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { m } from "framer-motion";
import { SmartImage } from "./SmartImage";
import { formatCurrency } from "../utils/format";
import { ShoppingCart, ShoppingBag, Check, CheckCircle2, PlayCircle, Eye } from "lucide-react";
import { useCartStore } from "../store/useCartStore";

// ✅ Added enrolled properties to the props
const CourseCard = ({
  course,
  enrolledCourses = [],
  enrolledBatches = []
}: {
  key?: React.Key,
  course: any,
  enrolledCourses?: any[],
  enrolledBatches?: any[]
}) => {
  const isLive = course.course_type === "LIVE" || course.course_type === "RECORDED" ? course.course_type === "LIVE" : false;
  const courseUrl = isLive
    ? `/courses/live/${course.slug}`
    : `/courses/recorded/${course.slug}`;

  // 🛡️ OWNERSHIP CHECK: Dynamically checks if the course exists in the user's enrolled lists
  const isOwned = useMemo(() => {
    const targetId = String(course.id);
    if (isLive) {
      return Array.isArray(enrolledBatches) && enrolledBatches.some((item: any) =>
        String(item.batch?.course?.id) === targetId ||
        String(item.course?.id) === targetId ||
        item.batch?.course_title === course.title // Fallback check
      );
    } else {
      return Array.isArray(enrolledCourses) && enrolledCourses.some((item: any) =>
        String(item.course?.id) === targetId ||
        String(item.id) === targetId ||
        item.course?.title === course.title // Fallback check
      );
    }
  }, [course.id, course.title, isLive, enrolledBatches, enrolledCourses]);

  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);
  const setIsOpen = useCartStore((state: any) => state.setIsOpen);
  const navigate = useNavigate();

  // Check if item is in cart
  const cartItem = Array.isArray(cart) && cart.find(
    (item) => String(item.item_id) === String(course.id) && item.item_type === (isLive ? 'BATCH' : 'RECORDED')
  );
  const isItemInCart = !!cartItem;

  const handleActionClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isOwned) {
      navigate('/dashboard');
      return;
    }

    if (isItemInCart) {
        // Just open cart if already in
        if (typeof setIsOpen === 'function') setIsOpen(true);
        return;
    }

    try {
        const type = isLive ? 'BATCH' : 'RECORDED';
        // For simple card interaction, we use the first batch if live
        const idToUse = isLive ? course.batches?.[0]?.id : course.id;
        if (!idToUse) {
            navigate(courseUrl); // Go to detail if no batch available
            return;
        }

        const fallbackDetails = {
            title: course.title,
            thumbnail: course.thumbnail,
            price: course.price,
            discounted_price: course.discounted_price,
            final_price: course.is_discounted ? (course.discounted_price || course.price) : course.price
        };

        await addToCart(idToUse, type, fallbackDetails);
        if (typeof setIsOpen === 'function') setIsOpen(true);
    } catch (error) {
        console.error("Cart error", error);
    }
  };

  return (
    <m.div
      whileHover={{ y: -6 }}
      className="group relative flex flex-col h-full bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden border border-slate-100 dark:border-slate-800/60 shadow-sm hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.06)] transition-all duration-500"
    >
      <Link to={courseUrl} className="flex flex-col h-full w-full">
        {/* 📸 Thumbnail Section */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <SmartImage
            src={course.thumbnail}
            alt={course.title}
            maxSizeKB={100}
            className={`w-full h-full object-cover transition-transform duration-[1.5s] ease-out ${isOwned ? 'opacity-85 grayscale-[0.2]' : ''}`}
          />

          {/* Dynamic Mode Badge Bottom-Right */}
          <div className="absolute bottom-4 right-4 z-20">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl backdrop-blur-3xl border border-white/10 shadow-2xl transition-all duration-500
              ${isLive ? "bg-rose-500/90 text-white" : "bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white"}`}
            >
              {isLive ? (
                <>
                  <div className="w-1 h-1 bg-white rounded-full animate-pulse shadow-[0_0_8px_white]" />
                  <span className="text-[8px] font-black uppercase tracking-widest italic">Live</span>
                </>
              ) : (
                <>
                  <PlayCircle size={12} className="text-blue-500" />
                  <span className="text-[8px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300">Recorded</span>
                </>
              )}
            </div>
          </div>

          {/* Overlay on Hover */}
          <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* 📝 Content Area */}
        <div className="flex flex-col flex-grow px-5 pt-5 pb-3">
          <h3 className="text-sm font-black text-slate-900 dark:text-white line-clamp-2 leading-tight transition-transform duration-500">
            {course.title}
          </h3>
        </div>

        <div className="px-5 pb-5 relative">
          <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-50 dark:border-slate-800">
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className={`text-sm font-black ${isOwned ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                  {isOwned ? "Enrolled" : `৳${Math.round(course.is_discounted ? (Number(course.discounted_price) || 0) : (Number(course.price) || 0))}`}
                </span>
                {!isOwned && course.is_discounted && (
                  <span className="text-[9px] text-slate-400 line-through font-bold">৳{Math.round(Number(course.price))}</span>
                )}
              </div>
            </div>

            <button
              onClick={handleActionClick}
              className={`
                w-8 h-8 rounded-lg transition-all flex items-center justify-center relative z-30
                ${isOwned
                  ? "bg-emerald-500 text-white hover:bg-emerald-600 hover:scale-105 shadow-md shadow-emerald-500/20"
                  : isItemInCart
                    ? "bg-blue-600 text-white shadow-md text-white"
                    : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white active:scale-95 shadow-md"
                }
              `}
            >
              {isOwned ? (
                <CheckCircle2 size={14} />
              ) : isItemInCart ? (
                <Check size={14} />
              ) : (
                <ShoppingCart size={14} />
              )}
            </button>
          </div>
        </div>
      </Link>
    </m.div>
  );
};

export default CourseCard;