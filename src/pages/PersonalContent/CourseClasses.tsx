import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Loader2, Menu } from "lucide-react";

// API Services
import { getCourseBySlug } from "../../api/courseService";
import { getLessonDetails } from "../../api/contentService"; 

// Components
import LessonPlayer from "../../components/Classroom/LessonPlayer";
import CourseSidebar from "../../components/Classroom/CourseSidebar";

const CourseClasses = () => {
  const { slug } = useParams<{ slug: string }>();

  // --- STATE ---
  const [course, setCourse] = useState<any>(null);
  const [loadingCourse, setLoadingCourse] = useState(true);
  
  const [activeLessonId, setActiveLessonId] = useState<number | null>(null);
  const [lessonContent, setLessonContent] = useState<any>(null);
  const [loadingContent, setLoadingContent] = useState(false);

  // UI State
  const [expandedModules, setExpandedModules] = useState<number[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // --- 1. FETCH COURSE STRUCTURE ---
  useEffect(() => {
    if (!slug) return;
    
    const initCourse = async () => {
      try {
        const data = await getCourseBySlug(slug);
        setCourse(data);
        
        // Auto-select first lesson
        if (data.modules?.[0]?.lessons?.[0]) {
          const firstModuleId = data.modules[0].id;
          const firstLessonId = data.modules[0].lessons[0].id;
          
          setExpandedModules([firstModuleId]);
          setActiveLessonId(firstLessonId);
        }
      } catch (error) {
        console.error("Failed to load course", error);
      } finally {
        setLoadingCourse(false);
      }
    };

    initCourse();
  }, [slug]);

  // --- 2. FETCH SECURE LESSON CONTENT ---
  useEffect(() => {
    if (!activeLessonId) return;

    const fetchContent = async () => {
      setLoadingContent(true);
      setLessonContent(null);
      
      try {
        const secureData = await getLessonDetails(activeLessonId);
        setLessonContent(secureData);
      } catch (error) {
        console.error("Failed to load lesson content", error);
      } finally {
        setLoadingContent(false);
      }
    };

    fetchContent();
  }, [activeLessonId]);

  // --- HELPER ---
  const activeLessonBasicInfo = course?.modules
    ?.flatMap((m: any) => m.lessons)
    ?.find((l: any) => l.id === activeLessonId);

  if (loadingCourse) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950">
      <Loader2 className="animate-spin text-primary mb-4" size={40} />
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Loading Classroom...</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden font-sans">
      
      {/* ================= LEFT: PLAYER CANVAS ================= */}
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-white dark:bg-slate-950 relative">
        
        {/* Top Bar (Mobile Only) */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b dark:border-slate-800 bg-white dark:bg-slate-950 sticky top-0 z-30">
          <span className="text-xs font-bold truncate max-w-[200px] dark:text-white">{course?.title}</span>
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-900 dark:text-white">
            <Menu size={18} />
          </button>
        </div>

        {/* --- MAIN CONTENT AREA --- */}
        <LessonPlayer 
          loadingContent={loadingContent} 
          lessonContent={lessonContent} 
        />

        {/* --- DESCRIPTION AREA --- */}
        <div className="p-6 lg:p-10 max-w-4xl mx-auto w-full">
          <div className="flex items-center gap-3 mb-4">
             <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 text-[9px] font-black uppercase rounded-md">
                {activeLessonBasicInfo?.lesson_type || 'LESSON'}
             </span>
             <h1 className="text-2xl lg:text-3xl font-black dark:text-white tracking-tighter leading-tight">
                {activeLessonBasicInfo?.title || 'Course Intro'}
             </h1>
          </div>
          
          <div className="prose prose-sm prose-slate dark:prose-invert max-w-none">
             <div dangerouslySetInnerHTML={{ __html: lessonContent?.content || course?.description || "" }} />
          </div>
        </div>
      </div>

      {/* ================= RIGHT: SIDEBAR ================= */}
      <CourseSidebar 
        course={course}
        activeLessonId={activeLessonId}
        setActiveLessonId={setActiveLessonId}
        expandedModules={expandedModules}
        setExpandedModules={setExpandedModules}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      
    </div>
  );
};

export default CourseClasses;