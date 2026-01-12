import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { 
  PlayCircle, ChevronDown, ChevronUp, Loader2, Video,
  Layers, Zap, Info, X, ArrowRight, HelpCircle, FileText, Download,
  Lock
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
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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

  // Helper to render icon based on lesson type
  const getLessonIcon = (type: string, active: boolean) => {
    const className = active ? "text-white" : "text-slate-500";
    switch (type) {
      case "QUIZ": return <HelpCircle size={14} className={className} />;
      case "DOCUMENT": return <FileText size={14} className={className} />;
      default: return <Video size={14} className={className} />;
    }
  };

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
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 lg:px-8 py-4 border-b dark:border-slate-800/50 sticky top-0 z-30 bg-white dark:bg-slate-950/80 backdrop-blur-xl">
          <div className="flex items-center gap-2 max-w-[50%] lg:max-w-none">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
             <h1 className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.1em] text-slate-400 truncate">
               {courseData?.title}
             </h1>
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 rounded-xl bg-primary/10 text-primary flex items-center gap-2 text-[10px] font-bold uppercase">
            Curriculum {isSidebarOpen ? <X size={16}/> : <ArrowRight size={16}/>}
          </button>
        </div>

        {/* --- DYNAMIC CONTENT CANVAS --- */}
        <div className="bg-black relative aspect-video w-full shadow-2xl z-20 overflow-hidden">
          {activeLesson?.lesson_type === "VIDEO" || activeLesson?.recording_url ? (
            /* VIDEO RENDERER */
            activeLesson.video_url || activeLesson.recording_url ? (
              <VideoPlayer videoUrl={activeLesson.video_url || activeLesson.recording_url} />
            ) : (
              <div className="h-full flex flex-col items-center justify-center bg-slate-900 text-center p-6">
                <Video size={24} className="text-slate-600 mb-4" />
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-200">Video Processing</h3>
                <p className="text-[10px] text-slate-500 font-bold mt-2">The recording is being prepared.</p>
              </div>
            )
          ) : activeLesson?.lesson_type === "QUIZ" ? (
            /* QUIZ RENDERER */
            <div className="h-full flex flex-col items-center justify-center bg-slate-900 p-8 text-center">
              <div className="w-20 h-20 rounded-3xl bg-primary/20 flex items-center justify-center mb-6">
                <HelpCircle size={40} className="text-primary animate-bounce" />
              </div>
              <h2 className="text-xl lg:text-3xl font-black text-white mb-2 tracking-tighter">{activeLesson.title}</h2>
              <p className="text-slate-400 text-sm mb-8 font-medium">Test your knowledge on this module.</p>
              <button className="px-8 py-4 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl shadow-primary/20">
                Start Quiz Now
              </button>
            </div>
          ) : activeLesson?.lesson_type === "DOCUMENT" ? (
            /* DOCUMENT RENDERER */
            <div className="h-full flex flex-col items-center justify-center bg-slate-900 p-8 text-center">
              <FileText size={48} className="text-slate-500 mb-4" />
              <h3 className="text-white font-black uppercase tracking-widest mb-4">{activeLesson.title}</h3>
              <a 
                href={activeLesson.attachment_url} 
                download
                className="flex items-center gap-2 px-6 py-3 bg-white/10 text-white rounded-xl text-[10px] font-black uppercase hover:bg-white/20 transition-all"
              >
                <Download size={16} /> Download Resources
              </a>
            </div>
          ) : (
            /* INITIAL STATE */
            <div className="h-full flex items-center justify-center text-slate-700">
               <PlayCircle size={48} className="opacity-10" />
            </div>
          )}
        </div>

        {/* Lesson Description Area */}
        <div className="p-6 lg:p-10 max-w-4xl">
          <div className="flex items-center gap-3 mb-3">
             <span className="px-2 py-0.5 bg-primary/10 text-primary text-[9px] font-black uppercase rounded-md">
                {activeLesson?.lesson_type}
             </span>
             <h2 className="text-2xl lg:text-4xl font-black dark:text-white tracking-tighter">
                {activeLesson?.title}
             </h2>
          </div>
          
          <div className="flex gap-8 border-b dark:border-slate-800 mb-8 mt-10">
            {['curriculum', 'batches'].map((tab) => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)} 
                className={`pb-4 text-[10px] font-black uppercase tracking-widest relative transition-all
                  ${activeTab === tab ? 'text-primary' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {tab === 'curriculum' ? 'Overview' : 'Live Batches'}
                {activeTab === tab && (
                  <motion.div layoutId="tab-underline" className="absolute bottom-0 inset-x-0 h-0.5 bg-primary"/>
                )}
              </button>
            ))}
          </div>
          
          <div className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed pb-20">
             <div dangerouslySetInnerHTML={{ __html: activeLesson?.description || "No specific details provided for this session." }} />
          </div>
        </div>
      </div>

      {/* --- RIGHT: CONTENT SIDEBAR --- */}
      <div className={`
        fixed lg:static inset-y-0 right-0 z-50 w-[85%] sm:w-[400px] lg:w-[420px] 
        bg-white dark:bg-slate-900 border-l dark:border-slate-800 flex flex-col
        transform transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-widest dark:text-white flex items-center gap-3">
            <Layers size={18} className="text-primary"/> Curriculum
          </h3>
          <X className="lg:hidden text-slate-400" onClick={() => setIsSidebarOpen(false)} />
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeTab === "curriculum" ? (
            courseData.modules?.map((mod: any, idx: number) => (
              <div key={mod.id} className="rounded-2xl border dark:border-slate-800 overflow-hidden bg-slate-50/50 dark:bg-slate-800/20">
                <button 
                  onClick={() => setExpandedSections(prev => prev.includes(mod.id) ? [] : [mod.id])}
                  className="w-full flex items-center justify-between p-4"
                >
                  <span className="text-xs font-bold dark:text-white truncate pr-4">0{idx+1}. {mod.title}</span>
                  {expandedSections.includes(mod.id) ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
                </button>
                
                {expandedSections.includes(mod.id) && (
                  <div className="p-2 space-y-1 bg-white dark:bg-slate-900/40">
                    {mod.lessons?.map((lesson: any) => (
                      <button 
                        key={lesson.id} 
                        onClick={() => { setActiveLesson(lesson); if(window.innerWidth < 1024) setIsSidebarOpen(false); }}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left
                          ${activeLesson?.id === lesson.id 
                            ? 'bg-primary text-white' 
                            : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                      >
                        <div className={`p-2 rounded-lg ${activeLesson?.id === lesson.id ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-800'}`}>
                          {getLessonIcon(lesson.lesson_type, activeLesson?.id === lesson.id)}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-[11px] font-bold truncate">{lesson.title}</span>
                          <span className="text-[8px] font-black uppercase opacity-60 mt-0.5">
                            {lesson.lesson_type === "VIDEO" ? "12:45 MIN" : lesson.lesson_type}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="p-4 text-center text-slate-500 text-[10px] font-black uppercase tracking-widest">
              Live batch info is only available for active cohorts.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseClasses;