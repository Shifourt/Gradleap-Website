import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  PlayCircle, ChevronDown, ChevronUp, Clock, 
  Calendar, MonitorPlay, ArrowLeft, Loader2, Video,
  Layers, Zap, Info, Menu, X,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getCourseBySlug } from "../../api/courseService";
import VideoPlayer from "../../components/VideoPlayer";

const CourseClasses = () => {
  const { slug } = useParams<{ slug: string }>();
  const [courseData, setCourseData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("curriculum"); 
  const [activeLesson, setActiveLesson] = useState<any>(null);
  const [expandedSections, setExpandedSections] = useState<number[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile sidebar toggle

  useEffect(() => {
    if (slug) {
      getCourseBySlug(slug).then(data => {
        setCourseData(data);
        if (data.modules?.[0]?.lessons?.[0]) {
          setActiveLesson(data.modules[0].lessons[0]);
          setExpandedSections([data.modules[0].id]);
        }
        setLoading(false);
      });
    }
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950">
      <Loader2 className="animate-spin text-primary mb-4" size={40} />
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Syncing Classroom...</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden">
      
      {/* --- LEFT: CINEMATIC VIEWER --- */}
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-white dark:bg-slate-950">
        
        {/* Top Header - Adjusted for Mobile */}
        <div className="flex items-center justify-between px-4 lg:px-8 py-4 bg-white dark:bg-slate-950 border-b dark:border-slate-800/50 sticky top-0 z-30 backdrop-blur-xl">
          
          <div className="flex items-center gap-2 lg:gap-3 max-w-[50%] lg:max-w-none">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
             <h1 className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.1em] lg:tracking-[0.2em] text-slate-400 truncate">
               <span className="hidden sm:inline text-slate-500">Learning:</span> {courseData?.title}
             </h1>
          </div>

          {/* Sidebar Toggle for Mobile */}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden p-2 rounded-xl bg-primary/10 text-primary"
          >
            Curriculum{isSidebarOpen ? <X size={20}/> : <ArrowRight size={20}/>}
          </button>
          
          <div className="w-10 hidden lg:block" />
        </div>

        {/* Video Canvas - Fixed aspect ratio and high priority */}
        <div className="bg-black relative aspect-video w-full shadow-2xl z-20 overflow-hidden">
          {activeLesson ? (
            // Check if either URL exists
            (activeLesson.video_url || activeLesson.recording_url) ? (
              <div className="w-full h-full">
                <VideoPlayer 
                  videoUrl={activeLesson.video_url || activeLesson.recording_url} 
                />
              </div>
            ) : (
              /* --- FALLBACK: Lesson exists but no Video URL --- */
              <div className="h-full flex flex-col items-center justify-center bg-slate-900 text-center p-6">
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                  <Video size={24} className="text-slate-500 opacity-50" />
                </div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-200 mb-2">
                  Class Content Unavailable
                </h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight max-w-[250px] leading-relaxed">
                  The recording or video for this session hasn't been uploaded yet. Please check back later.
                </p>
              </div>
            )
          ) : (
            /* --- INITIAL STATE: No lesson selected --- */
            <div className="h-full flex flex-col items-center justify-center text-slate-600 p-4 text-center">
              <PlayCircle size={48} className="opacity-10 mb-4 animate-pulse"/>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-40">
                Select a lesson from the sidebar to begin
              </p>
            </div>
          )}
        </div>

        {/* Lesson Info - Optimized padding for mobile */}
        <div className="p-6 lg:p-10 max-w-4xl">
          <div className="flex items-center gap-3 mb-3">
             <span className="px-2 py-0.5 bg-primary/10 text-primary text-[8px] lg:text-[9px] font-black uppercase tracking-widest rounded-md">
                M-{activeLesson?.module_id || "01"}
             </span>
             <span className="text-slate-300 dark:text-slate-700">/</span>
             <span className="text-slate-500 text-[8px] lg:text-[9px] font-black uppercase tracking-widest">
                L-{activeLesson?.id || "01"}
             </span>
          </div>
          <h2 className="text-2xl lg:text-4xl font-black dark:text-white mb-6 tracking-tighter leading-tight">
            {activeLesson?.title}
          </h2>
          
          <div className="flex gap-6 lg:gap-10 border-b dark:border-slate-800 mb-6 lg:mb-10 overflow-x-auto no-scrollbar">
            {[
              { id: 'curriculum', label: 'Overview', icon: Info },
              { id: 'batches', label: 'Live', icon: Zap }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)} 
                className={`flex items-center gap-2 pb-4 text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] relative transition-all shrink-0
                  ${activeTab === tab.id ? 'text-primary' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <tab.icon size={14} />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="tab-underline" className="absolute bottom-0 inset-x-0 h-0.5 bg-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)]"/>
                )}
              </button>
            ))}
          </div>
          
          <div className="text-slate-600 dark:text-slate-400 text-sm lg:text-base leading-relaxed font-medium pb-20 lg:pb-0">
             <p dangerouslySetInnerHTML={{ __html: activeLesson?.description || courseData?.short_description }} />
          </div>
        </div>
      </div>

      {/* --- RIGHT: CONTENT SIDEBAR --- */}
      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <div className={`
        fixed lg:static inset-y-0 right-0 z-50
        w-[85%] sm:w-[400px] lg:w-[420px] 
        bg-white dark:bg-slate-900 
        border-l dark:border-slate-800 
        flex flex-col h-full 
        transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        {/* Sidebar Header */}
        <div className="p-6 lg:p-8 border-b dark:border-slate-800 bg-white dark:bg-slate-900/50">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[10px] lg:text-xs font-black uppercase tracking-[0.2em] dark:text-white flex items-center gap-3">
              <Layers size={18} className="text-primary"/> 
              Content
            </h3>
            <button className="lg:hidden" onClick={() => setIsSidebarOpen(false)}>
              <X size={20} className="text-slate-400" />
            </button>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
             <div className="bg-primary w-1/3 h-full rounded-full" />
          </div>
        </div>

        {/* Sidebar Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeTab === "curriculum" ? (
            courseData.modules?.map((mod: any, index: number) => (
              <div key={mod.id} className="rounded-2xl lg:rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800/50 bg-white dark:bg-slate-800/20">
                <button 
                  onClick={() => setExpandedSections(prev => prev.includes(mod.id) ? [] : [mod.id])} 
                  className={`w-full flex items-center justify-between p-4 transition-all
                    ${expandedSections.includes(mod.id) ? 'bg-slate-50 dark:bg-slate-800/50' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'}`}
                >
                  <div className="flex items-center gap-3 text-left">
                    <span className="text-[10px] font-black text-slate-300">0{index + 1}</span>
                    <span className="dark:text-white font-bold text-xs lg:text-sm tracking-tight">{mod.title}</span>
                  </div>
                  {expandedSections.includes(mod.id) ? <ChevronUp size={16} className="text-primary"/> : <ChevronDown size={16} className="text-slate-500"/>}
                </button>
                
                <AnimatePresence>
                  {expandedSections.includes(mod.id) && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-slate-50/50 dark:bg-slate-900/20"
                    >
                      <div className="p-2 space-y-1">
                        {mod.lessons?.map((lesson: any) => (
                          <button 
                            key={lesson.id} 
                            onClick={() => {
                              setActiveLesson(lesson);
                              if(window.innerWidth < 1024) setIsSidebarOpen(false); // Close drawer on mobile
                            }} 
                            className={`w-full flex items-center gap-3 p-3 lg:p-4 rounded-xl transition-all text-left
                              ${activeLesson?.id === lesson.id 
                                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                                : 'text-slate-500 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                          >
                            <div className={`p-2 rounded-lg shrink-0 ${activeLesson?.id === lesson.id ? 'bg-white/20' : 'bg-white dark:bg-slate-700 shadow-sm'}`}>
                              <Video size={12} />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="text-[10px] lg:text-[11px] font-bold leading-tight truncate">{lesson.title}</span>
                              <span className={`text-[8px] font-black uppercase tracking-widest mt-1 opacity-60`}>12:45 MIN</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))
          ) : (
             <div className="space-y-4">
               {/* Batch View (Similar mobile optimizations) */}
               {courseData.batches?.map((batch: any) => (
                  <div key={batch.id} className="p-5 rounded-3xl bg-white dark:bg-slate-800/20 border border-slate-100 dark:border-slate-800">
                    <h4 className="text-[10px] font-black dark:text-white uppercase tracking-widest mb-4">{batch.title}</h4>
                    <div className="space-y-2">
                      {batch.sessions?.map((session: any) => (
                        <div 
                          key={session.id} 
                          onClick={() => {
                            setActiveLesson(session);
                            if(window.innerWidth < 1024) setIsSidebarOpen(false);
                          }} 
                          className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 hover:border-primary/30 border border-transparent cursor-pointer transition-all"
                        >
                          <Video size={14} className="text-primary"/>
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold text-slate-900 dark:text-slate-200 truncate">{session.title}</p>
                            <p className="text-[8px] text-slate-500 uppercase font-black">{session.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
               ))}
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseClasses;