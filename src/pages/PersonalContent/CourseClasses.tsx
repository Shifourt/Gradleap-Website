import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  PlayCircle, ChevronDown, ChevronUp, Loader2, Video,
  Layers, X, ArrowRight, HelpCircle, FileText, Download,
  Lock, Menu
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// API Services
import { getCourseBySlug } from "../../api/courseService";
import { getLessonDetails } from "../../api/contentService"; 

// Components
import VideoPlayer from "../../components/VideoPlayer";

const CourseClasses = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  // --- STATE ---
  const [course, setCourse] = useState<any>(null);
  const [loadingCourse, setLoadingCourse] = useState(true);
  
  // The specific lesson selected in the sidebar
  const [activeLessonId, setActiveLessonId] = useState<number | null>(null);
  
  // The secure content (video URL, PDF) fetched for the active lesson
  const [lessonContent, setLessonContent] = useState<any>(null);
  const [loadingContent, setLoadingContent] = useState(false);

  // UI State
  const [expandedModules, setExpandedModules] = useState<number[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // --- 1. FETCH COURSE STRUCTURE (MENU) ---
  useEffect(() => {
    if (!slug) return;
    
    const initCourse = async () => {
      try {
        const data = await getCourseBySlug(slug);
        setCourse(data);
        
        // Auto-select the first lesson of the first module
        if (data.modules?.[0]?.lessons?.[0]) {
          const firstModuleId = data.modules[0].id;
          const firstLessonId = data.modules[0].lessons[0].id;
          
          setExpandedModules([firstModuleId]);
          setActiveLessonId(firstLessonId);
        }
      } catch (error) {
        console.error("Failed to load course", error);
        // Optional: Redirect to 404 or show error
      } finally {
        setLoadingCourse(false);
      }
    };

    initCourse();
  }, [slug]);

  // --- 2. FETCH SECURE LESSON CONTENT (ON CLICK) ---
  useEffect(() => {
    if (!activeLessonId) return;

    const fetchContent = async () => {
      setLoadingContent(true);
      setLessonContent(null); // Clear previous content while loading
      // 🔍 DEBUG: Check if this ID matches what is in your database
    console.log("👉 Requesting Lesson ID:", activeLessonId);
      
      try {
        // Use the secure API we built earlier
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


  // --- HELPERS ---
  const toggleModule = (modId: number) => {
    setExpandedModules(prev => 
      prev.includes(modId) ? prev.filter(id => id !== modId) : [...prev, modId]
    );
  };

  const getLessonIcon = (type: string, isActive: boolean) => {
    const className = isActive ? "text-white" : "text-slate-500";
    if (type === "QUIZ") return <HelpCircle size={14} className={className} />;
    if (type === "DOCUMENT") return <FileText size={14} className={className} />;
    return <Video size={14} className={className} />;
  };

  // Find the basic info (title) of the active lesson from the course structure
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
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <Menu size={18} />
          </button>
        </div>

        {/* --- MAIN VIDEO/CONTENT AREA --- */}
        <div className="w-full aspect-video bg-black relative shadow-2xl z-20 flex items-center justify-center overflow-hidden">
          {loadingContent ? (
            <div className="text-center">
              <Loader2 className="animate-spin text-primary mx-auto mb-4" size={32} />
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest"> decrypting stream...</p>
            </div>
          ) : lessonContent ? (
             // RENDER BASED ON TYPE
             <>
               {lessonContent.lesson_type === 'VIDEO' && (
                  lessonContent.video_url ? (
                    <VideoPlayer videoUrl={lessonContent.video_url} />
                  ) : (
                    <div className="text-center p-8">
                      <Lock size={32} className="text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-400 font-bold">Content Locked or Unavailable</p>
                    </div>
                  )
               )}

               {lessonContent.lesson_type === 'DOCUMENT' && (
                 <div className="text-center p-10">
                   <FileText size={64} className="text-slate-700 mx-auto mb-6" />
                   <h2 className="text-2xl text-white font-bold mb-6">{lessonContent.title}</h2>
                   {lessonContent.document_file && (
                     <a 
                       href={lessonContent.document_file} 
                       target="_blank"
                       rel="noreferrer"
                       className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all"
                     >
                       <Download size={16} /> Open Resource
                     </a>
                   )}
                 </div>
               )}

               {lessonContent.lesson_type === 'QUIZ' && (
                 <div className="text-center p-10">
                   <HelpCircle size={64} className="text-primary mx-auto mb-6" />
                   <h2 className="text-2xl text-white font-bold mb-4">{lessonContent.title}</h2>
                   <button className="px-8 py-4 bg-white text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">
                     Start Quiz
                   </button>
                 </div>
               )}
             </>
          ) : (
            <div className="text-slate-600 flex flex-col items-center">
              <PlayCircle size={48} className="opacity-20 mb-2" />
              <span className="text-xs font-bold">Select a lesson to start</span>
            </div>
          )}
        </div>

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
             {/* If the secure content has a description, show it, otherwise fallback */}
             <div dangerouslySetInnerHTML={{ __html: lessonContent?.content || course?.description || "" }} />
          </div>
        </div>
      </div>

      {/* ================= RIGHT: CURRICULUM SIDEBAR ================= */}
      <div className={`
        fixed lg:static inset-y-0 right-0 z-50 w-[85%] sm:w-[400px] lg:w-[380px] 
        bg-white dark:bg-slate-950 border-l dark:border-slate-800 flex flex-col
        transform transition-transform duration-300 shadow-2xl lg:shadow-none
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        
        {/* Sidebar Header */}
        <div className="p-5 border-b dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <h3 className="text-xs font-black uppercase tracking-widest dark:text-white flex items-center gap-2">
            <Layers size={16} className="text-primary"/> Course Content
          </h3>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400">
            <X size={20} />
          </button>
        </div>

        {/* Modules List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {course?.modules?.map((mod: any, idx: number) => (
            <div key={mod.id} className="rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
              {/* Module Header */}
              <button 
                onClick={() => toggleModule(mod.id)}
                className="w-full flex items-center justify-between p-4 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="text-left pr-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">
                    Module {idx + 1}
                  </span>
                  <span className="text-xs font-bold dark:text-slate-200 line-clamp-1">
                    {mod.title}
                  </span>
                </div>
                {expandedModules.includes(mod.id) ? <ChevronUp size={16} className="text-slate-400"/> : <ChevronDown size={16} className="text-slate-400"/>}
              </button>
              
              {/* Lessons List */}
              <AnimatePresence>
                {expandedModules.includes(mod.id) && (
                  <motion.div 
                    initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-2 space-y-1">
                      {mod.lessons?.map((lesson: any) => {
                        const isActive = activeLessonId === lesson.id;
                        return (
                          <button 
                            key={lesson.id} 
                            onClick={() => {
                              setActiveLessonId(lesson.id);
                              if (window.innerWidth < 1024) setIsSidebarOpen(false); // Close mobile menu
                            }}
                            className={`w-full flex items-start gap-3 p-3 rounded-lg transition-all text-left border border-transparent
                              ${isActive 
                                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                                : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-100 dark:hover:border-slate-700'}`}
                          >
                            <div className={`mt-0.5 ${isActive ? 'text-white' : 'text-slate-400'}`}>
                              {getLessonIcon(lesson.lesson_type, isActive)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-[11px] font-bold leading-tight ${isActive ? 'text-white' : 'dark:text-slate-300'}`}>
                                {lesson.title}
                              </p>
                              <div className="flex items-center gap-2 mt-1.5">
                                <span className={`text-[9px] font-black uppercase tracking-wider ${isActive ? 'text-white/80' : 'text-slate-400'}`}>
                                  {lesson.duration || "10 min"}
                                </span>
                                {isActive && <span className="w-1 h-1 rounded-full bg-white animate-pulse" />}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default CourseClasses;