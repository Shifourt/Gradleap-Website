import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Loader2, User, BookOpen,
  Calendar, Info, Globe, BarChart, CheckCircle, FileText
} from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';

// API & Context
import { getCourseBySlug } from '../../../api/courseService';
import { useAuth } from '../../../context/AuthContext';
import { useCartStore } from '../../../store/useCartStore';
import { useEnrolledCourses } from '../../../hooks/useEnrolledCourses';
import { fbEvent } from '../../../utils/pixel';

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

  const [activeTab, setActiveTab] = useState<'about' | 'syllabus' | 'curriculum' | 'mentor'>('about');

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
    if (!slug) return;

    const fetchCourse = async () => {
      try {
        setLoading(true);
        const data = await getCourseBySlug(slug);
        
        if (!data || !data.id) {
          setCourse(null);
          return;
        }

        setCourse(data);
        if (data.course_type === 'LIVE' && data.batches?.length > 0) {
          setSelectedBatch(data.batches[0]);
        }
        
        // 🛡️ Meta Tracker
        const finalPrice = data.is_discounted ? (data.discounted_price || data.price) : data.price;
        fbEvent('ViewContent', {
          content_name: data.title,
          content_category: data.category?.name || 'Education',
          content_ids: [data.slug || String(data.id)],
          content_type: 'product',
          value: Number(finalPrice),
          currency: 'BDT'
        });

      } catch (err) {
        console.error("🔥 Course Detail Error:", err);
        setCourse(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950 px-6 gap-6">
      <Loader2 className="animate-spin text-primary" size={40} />
      <m.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="flex flex-col items-center gap-4"
      >
        <p className="text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em] text-[10px]">Course link is taking long...</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-full font-black uppercase tracking-widest text-[9px] transition-all border border-primary/20 hover:scale-105 active:scale-95"
        >
          Reload Page
        </button>
      </m.div>
    </div>
  );

  if (!course) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950 px-6">
      <h2 className="text-slate-900 dark:text-white font-black text-2xl uppercase tracking-tighter mb-4">Course not found</h2>
      <Link to="/" className="text-primary font-bold uppercase text-xs tracking-widest hover:underline">Return Home</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors pb-24 lg:pb-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 py-8 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* LEFT: Course Thumbnail & Selection (Sidebar logic) */}
          <div className="lg:col-span-4 w-full">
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

          {/* RIGHT: Course Information & Content */}
          <div className="lg:col-span-8 w-full">
            <m.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              
              {/* Status Tags */}
              <div className="flex flex-wrap items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest mb-4">
                <span className="bg-primary/10 px-3 py-1 rounded-full">{course.category?.name || "Premium Course"}</span>
                {course.course_type === 'LIVE' && (
                  <span className="bg-rose-500/10 text-rose-500 px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" /> Live Mentorship
                  </span>
                )}
                <span className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800" />
                <span className="text-amber-500 flex items-center gap-1">★ 4.9 Rating</span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-7xl font-black text-slate-900 dark:text-white mb-6 leading-[1.1] tracking-tighter capitalize break-words">
                {course.title}
              </h1>

              {/* Metadata Summary */}
              <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-10 border-b border-slate-50 dark:border-slate-800/50 pb-8">
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <User size={14} className="text-primary" />
                  </div>
                  <span className="text-slate-900 dark:text-white">Mentor: {course.instructor_name || "GradLeap Expert"}</span>
                </div>
                <div className="flex items-center gap-2"><Globe size={14} className="text-primary"/> {course.language}</div>
                <div className="flex items-center gap-2"><BarChart size={14} className="text-primary"/> {course.level}</div>
              </div>

              {/* Description & Curriculum Tabs */}
              <div className="space-y-12">
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-[2rem] p-6 lg:p-10 border border-slate-100 dark:border-slate-800">
                  {/* Custom Tab Navigation */}
                  <div className="flex overflow-x-auto gap-8 border-b border-slate-100 dark:border-slate-800 mb-8 no-scrollbar">
                    {[
                      { id: 'about', label: 'Overview', icon: Info },
                      { id: 'syllabus', label: 'Syllabus', icon: FileText },
                      {
                        id: 'curriculum',
                        label: course.course_type === 'LIVE' ? 'Batches' : 'Curriculum',
                        icon: course.course_type === 'LIVE' ? Calendar : BookOpen
                      },
                      { id: 'mentor', label: 'Instructor', icon: User }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`pb-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-colors border-b-2
                          ${activeTab === tab.id
                            ? 'text-primary border-primary'
                            : 'text-slate-400 border-transparent hover:text-slate-900 dark:hover:text-white'}`}
                      >
                        <tab.icon size={14} /> {tab.label}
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
                        <div className="prose prose-slate dark:prose-invert max-w-none font-medium text-slate-600 dark:text-slate-300"
                          dangerouslySetInnerHTML={{ __html: course.description }} />
                      )}

                      {activeTab === 'syllabus' && (
                        <div className="prose prose-slate dark:prose-invert max-w-none font-medium text-slate-600 dark:text-slate-300">
                          {course.short_description ? (
                            <div dangerouslySetInnerHTML={{ __html: course.short_description }} />
                          ) : (
                            <p className="italic text-slate-500">Syllabus details will be updated soon.</p>
                          )}
                        </div>
                      )}

                      {activeTab === 'curriculum' && (
                        <div className="mt-2 text-slate-900 dark:text-white">
                          {course.course_type === 'LIVE' ? <LiveBatchSchedule course={course} /> : <RecordedCurriculum course={course} />}
                        </div>
                      )}

                      {activeTab === 'mentor' && (
                        <div className="space-y-8">
                          {course.instructors && course.instructors.length > 0 ? (
                            <div className="grid grid-cols-1 gap-8">
                                {course.instructors.map((instructor: any) => (
                                  <div key={instructor.id} className="flex flex-col sm:flex-row gap-8 items-center sm:items-start bg-white dark:bg-slate-950 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                                    <div className="w-24 h-24 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0 border-4 border-slate-50 dark:border-slate-900 shadow-md">
                                      {instructor.photo ? <img src={instructor.photo} alt={instructor.name} className="w-full h-full object-cover" /> : <User size={30} className="text-slate-400" />}
                                    </div>
                                    <div className="flex-1 text-center sm:text-left">
                                      <h4 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{instructor.name}</h4>
                                      <p className="text-primary text-[9px] font-black uppercase tracking-[0.2em] mt-1 mb-4">{instructor.designation || 'Lead Mentor'}</p>
                                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">{instructor.bio || "GradLeap industry expert."}</p>
                                    </div>
                                  </div>
                                ))}
                            </div>
                          ) : (
                                <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start bg-white dark:bg-slate-950 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                                  <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 border-4 border-slate-50 dark:border-slate-900 shadow-md">
                                    <User size={32} className="text-slate-400" />
                                  </div>
                                  <div className="text-center sm:text-left">
                                    <h4 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{course.instructor_name}</h4>
                                    <p className="text-primary text-[9px] font-black uppercase tracking-[0.2em] mt-1 mb-4">Lead Course Mentor</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">Expert industry professional at GradLeap.</p>
                                  </div>
                                </div>
                          )}
                        </div>
                      )}
                    </m.div>
                  </AnimatePresence>
                </div>

                {/* Secure/Trust Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                  <div className="flex items-center gap-4 p-5 lg:p-6 bg-slate-50 dark:bg-slate-900/50 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center text-emerald-500 shadow-sm">
                      <CheckCircle size={20} />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 dark:text-white uppercase text-[10px] tracking-widest">Verified Content</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Approved by GradLeap Academic Board</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-5 lg:p-6 bg-slate-50 dark:bg-slate-900/50 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center text-blue-500 shadow-sm">
                      <Globe size={20} />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 dark:text-white uppercase text-[10px] tracking-widest">Global Access</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Study from anywhere in the world</p>
                    </div>
                  </div>
                </div>

              </div>
            </m.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;