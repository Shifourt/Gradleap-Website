import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Loader2, Info } from 'lucide-react';

// API & Context
import { getCourseBySlug } from '../../api/courseService';
import { useAuth } from '../../context/AuthContext';
import { useCartStore } from '../../store/useCartStore';
import { useEnrolledCourses } from '../../hooks/useEnrolledCourses'; 

// Components
import CourseHeader from './CourseHeader';
import CourseSidebar from './CourseSidebar';
import RecordedCurriculum from './RecordedCurriculum';
import LiveBatchSchedule from './LiveBatchSchedule';
import { SmartImage } from '../../components/SmartImage';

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

  const { recordedCourses, liveCourses } = useEnrolledCourses(user);

  const isItemInCart = useMemo(() => {
    if (!course || !Array.isArray(cart)) return false;
    
    if (course.course_type === 'LIVE') {
      if (!selectedBatch) return false;
      return cart.some((item) => String(item.item_id) === String(selectedBatch.id) && item.item_type === 'BATCH');
    } else {
      return cart.some((item) => String(item.item_id) === String(course.id) && item.item_type === 'COURSE');
    }
  }, [cart, course, selectedBatch]);

  // 🛡️ OMNI-CATCH ENROLLMENT CHECK: Scans every possible DRF response shape
  const isEnrolled = useMemo(() => {
    if (!isAuthenticated || !user || !course) return false;
    
    if (course.course_type === 'RECORDED') {
      const targetCourseId = String(course.id);
      return recordedCourses.some((item: any) => 
        String(item.id) === targetCourseId || 
        String(item.course?.id) === targetCourseId ||
        String(item.course_id) === targetCourseId ||
        String(item.course) === targetCourseId ||
        String(item.item_details?.id) === targetCourseId
      );
    } else {
      // ✅ FIX FOR LIVE COURSES: Checks every possible key the backend might use for the Batch ID
      if (!selectedBatch) return false;
      const targetBatchId = String(selectedBatch.id);
      
      return liveCourses.some((item: any) => 
        String(item.id) === targetBatchId || 
        String(item.batch?.id) === targetBatchId || 
        String(item.batch_id) === targetBatchId ||
        String(item.batch) === targetBatchId ||
        String(item.item_details?.id) === targetBatchId
      );
    }
  }, [isAuthenticated, user, course, recordedCourses, liveCourses, selectedBatch]);

  // 🔍 DEBUGGING LOGS: Kept active so you can verify the exact match
  useEffect(() => {
    if (!loading && course) {
      console.group("🕵️ [Debug] Enrollment Status Check");
      console.log("1. Course Type:", course.course_type);
      console.log("2. Target BATCH ID We Are Looking For:", course.course_type === 'LIVE' ? selectedBatch?.id : 'N/A');
      console.log("3. My Live Batches Array:", liveCourses);
      console.log("4. FINAL isEnrolled Result:", isEnrolled);
      console.groupEnd();
    }
  }, [loading, course, recordedCourses, liveCourses, isEnrolled, selectedBatch]);

  const handleAddToCart = async () => {
    if (!course) return;
    const type = course.course_type === 'LIVE' ? 'BATCH' : 'RECORDED';
    
    const fallbackDetails = {
      title: course.title,
      thumbnail: course.thumbnail,
      price: course.price,
      discounted_price: course.discounted_price,
      batch_name: selectedBatch ? (selectedBatch.batch_name || selectedBatch.name) : undefined,
      final_price: selectedBatch ? (selectedBatch.discounted_price || selectedBatch.price) : course.discounted_price
    };

    try {
      const idToUse = course.course_type === 'LIVE' ? selectedBatch?.id : course.id;
      if (!idToUse) return;

      await addToCart(idToUse, type, fallbackDetails);
      if (typeof setIsOpen === 'function') setIsOpen(true);
    } catch (error) {
      console.error("Failed to add course to cart", error);
    }
  };

  const handleBuyNow = async () => {
    if (!isEnrolled && !isItemInCart) {
      await handleAddToCart();
    }
    navigate('/checkout');
  };
  
  useEffect(() => { 
    window.scrollTo(0, 0);
    if (slug) {
      setLoading(true);
      getCourseBySlug(slug)
        .then(data => {
          setCourse(data);
          
          if (data.course_type === 'LIVE' && data.batches && data.batches.length > 0) {
            setSelectedBatch(data.batches[0]);
          }
          
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <span className="text-slate-500 font-black uppercase tracking-widest text-[10px]">Syncing Course Data...</span>
      </div>
    </div>
  );

  if (!course) return (
    <div className="min-h-screen flex flex-col items-center justify-center dark:bg-slate-950 px-6">
      <h2 className="text-white font-black text-2xl uppercase tracking-tighter mb-4">Course not found</h2>
      <Link to="/" className="text-primary font-bold uppercase text-xs tracking-widest">Return Home</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      <CourseHeader course={course} />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-7 space-y-12">
            <section className="prose prose-slate dark:prose-invert max-w-none">
              <div className="flex items-center gap-3 mb-6">
                <Info className="text-primary" size={24} />
                <h2 className="text-3xl font-black dark:text-white tracking-tight leading-none uppercase m-0">
                  Description
                </h2>
              </div>
              <div 
                className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium"
                dangerouslySetInnerHTML={{ __html: course.description }} 
              />
            </section>

            {course.course_type === 'LIVE' ? (
              <LiveBatchSchedule course={course} />
            ) : (
              <RecordedCurriculum course={course} />
            )}

            <section className="p-8 bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-32 h-32 rounded-3xl bg-primary/20 flex-shrink-0 overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl">
                   <SmartImage 
                      src={`https://ui-avatars.com/api/?name=${course.instructor_name}&background=0D8ABC&color=fff`} 
                      alt="Mentor" 
                      maxSizeKB={100}
                      className="w-full h-full object-cover"
                   />
                </div>
                <div>
                  <h3 className="text-2xl font-black dark:text-white uppercase tracking-tighter">Meet Your Lead Mentor</h3>
                  <h4 className="text-xl font-bold text-primary mt-1">{course.instructor_name}</h4>
                  <p className="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed text-sm">
                    Expert instructor with years of industry experience guiding students to success.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-5 relative">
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
      </div>
    </div>
  );
};

export default CourseDetail;