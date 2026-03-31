import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Loader2, User, BookOpen,
  Calendar, Info
} from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';

// API & Context
import { getCourseBySlug } from '../../../api/courseService';
import { useAuth } from '../../../context/AuthContext';
import { useCartStore } from '../../../store/useCartStore';
import { useEnrolledCourses } from '../../../hooks/useEnrolledCourses';

// Components
import CourseHeader from './CourseHeader';
import CourseSidebar from './CourseSidebar';
import RecordedCurriculum from './RecordedCurriculum';
import LiveBatchSchedule from './LiveBatchSchedule';

// Types
import { Course } from '@/src/utils/types';

const CourseDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);
  const setIsOpen = useCartStore((state: any) => state.setIsOpen);

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedBatch, setSelectedBatch] = useState<any>(null);

  const [activeTab, setActiveTab] = useState<'about' | 'curriculum' | 'mentor'>('about');

  const { recordedCourses, liveCourses } = useEnrolledCourses(user);

  const isItemInCart = useMemo(() => {
    if (!course || !Array.isArray(cart)) return false;
    if (course.course_type === 'LIVE') {
      if (!selectedBatch) return false;
      return cart.some((item) => String(item.item_id) === String(selectedBatch.id) && item.item_type === 'BATCH');
    }
    return cart.some((item) => String(item.item_id) === String(course.id) && item.item_type === 'COURSE');
  }, [cart, course, selectedBatch]);

  const isEnrolled = useMemo(() => {
    if (!isAuthenticated || !user || !course) return false;
    if (course.course_type === 'RECORDED') {
      const targetId = String(course.id);
      return recordedCourses.some((item: any) =>
        String(item.id) === targetId || String(item.course?.id) === targetId || String(item.item_details?.id) === targetId
      );
    } else {
      if (!selectedBatch) return false;
      const targetId = String(selectedBatch.id);
      return liveCourses.some((item: any) =>
        String(item.id) === targetId || String(item.batch?.id) === targetId || String(item.item_details?.id) === targetId
      );
    }
  }, [isAuthenticated, user, course, recordedCourses, liveCourses, selectedBatch]);

  const handleAddToCart = async () => {
    if (!course) return;
    const type = course.course_type === 'LIVE' ? 'BATCH' : 'RECORDED';
    const fallbackDetails = {
      title: course.title,
      thumbnail: course.thumbnail,
      price: course.price,
      discounted_price: course.discounted_price,
      batch_name: selectedBatch?.batch_name || selectedBatch?.name,
      final_price: course.course_type === 'LIVE'
        ? (selectedBatch?.is_discounted ? (selectedBatch.discounted_price || selectedBatch.price) : selectedBatch?.price)
        : (course.is_discounted ? (course.discounted_price || course.price) : course.price)
    };

    try {
      const idToUse = course.course_type === 'LIVE' ? selectedBatch?.id : course.id;
      if (!idToUse) return;
      await addToCart(idToUse, type, fallbackDetails);
      if (typeof setIsOpen === 'function') setIsOpen(true);
    } catch (error) {
      console.error("Cart error", error);
    }
  };

  const handleBuyNow = async () => {
    if (!isEnrolled && !isItemInCart) await handleAddToCart();
    navigate('/checkout');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    if (slug) {
      setLoading(true);
      getCourseBySlug(slug).then(data => {
        setCourse(data);
        if (data.course_type === 'LIVE' && data.batches?.length > 0) setSelectedBatch(data.batches[0]);
        setLoading(false);
      }).catch(() => setLoading(false));
    }
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950 px-6">
      <Loader2 className="animate-spin text-primary" size={40} />
    </div>
  );

  if (!course) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950 px-6">
      <h2 className="text-slate-900 dark:text-white font-black text-2xl uppercase tracking-tighter mb-4">Course not found</h2>
      <Link to="/" className="text-primary font-bold uppercase text-xs tracking-widest hover:underline">Return Home</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors pb-24 lg:pb-10">

      {/* --- 1. NEW DYNAMIC HERO HEADER --- */}
      <CourseHeader course={course} />

      {/* --- 2. MAIN CONTENT AREA --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:-mt-32">

          {/* Main Details (Tabs) */}
          <div className="lg:col-span-8 space-y-8 pt-8 lg:pt-0">
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 lg:p-10 shadow-xl border border-slate-100 dark:border-slate-800">

              {/* Custom Tab Navigation */}
              <div className="flex overflow-x-auto gap-8 border-b border-slate-100 dark:border-slate-800 mb-8 no-scrollbar">
                {[
                  { id: 'about', label: 'Overview', icon: Info },
                  {
                    id: 'curriculum',
                    // 🚀 Dynamic Label Logic
                    label: course.course_type === 'LIVE' ? 'Batches' : 'Curriculum',
                    // 🚀 Dynamic Icon Logic
                    icon: course.course_type === 'LIVE' ? Calendar : BookOpen
                  },
                  { id: 'mentor', label: 'Instructor', icon: User }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`pb-4 flex items-center gap-2 text-sm font-black uppercase tracking-widest whitespace-nowrap transition-colors border-b-2
                      ${activeTab === tab.id
                        ? 'text-primary border-primary'
                        : 'text-slate-400 border-transparent hover:text-slate-900 dark:hover:text-white'}`}
                  >
                    <tab.icon size={16} /> {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Panels */}
              <AnimatePresence mode="wait">
                <m.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === 'about' && (
                    <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 font-medium leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: course.description }} />
                  )}

                  {activeTab === 'curriculum' && (
                    <div className="mt-2">
                      {course.course_type === 'LIVE' ? <LiveBatchSchedule course={course} /> : <RecordedCurriculum course={course} />}
                    </div>
                  )}

                  {activeTab === 'mentor' && (
                    <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start bg-slate-50 dark:bg-slate-950 p-8 rounded-[2rem]">
                      <div className="w-24 h-24 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center shrink-0 border-4 border-white dark:border-slate-900 shadow-xl">
                        <User size={40} className="text-slate-400" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{course.instructor_name}</h4>
                        <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mt-1 mb-4">Lead Course Mentor</p>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
                          Expert industry professional at GradLeap. With years of hands-on experience in {course.category?.name || "this field"},
                          they bring practical insights and deep technical knowledge to help you master these skills.
                        </p>
                      </div>
                    </div>
                  )}
                </m.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-24">
              <CourseSidebar
                course={course}
                isEnrolled={isEnrolled}
                isItemInCart={isItemInCart}
                handleAddToCart={handleAddToCart}
                handleBuyNow={handleBuyNow}
                selectedBatch={selectedBatch}
                setSelectedBatch={setSelectedBatch}
              />
            </div>
          </div>

          {/* Mobile Actions (Sidebar logic handles fixed bottom bar) */}
          <div className="lg:hidden mt-8">
            <CourseSidebar
              course={course} isEnrolled={isEnrolled} isItemInCart={isItemInCart}
              handleAddToCart={handleAddToCart} handleBuyNow={handleBuyNow}
              selectedBatch={selectedBatch} setSelectedBatch={setSelectedBatch}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default CourseDetail;