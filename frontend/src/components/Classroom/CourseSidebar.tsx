import React from "react";
import { Layers, X, ChevronUp, ChevronDown, Video, HelpCircle, FileText, CheckCircle2, Award, Download, Check } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";

interface CourseSidebarProps {
  course: any;
  activeLessonId: number | null;
  setActiveLessonId: (id: number) => void;
  expandedModules: number[];
  setExpandedModules: React.Dispatch<React.SetStateAction<number[]>>;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  onDownloadCertificate?: () => void;
}

const CourseSidebar: React.FC<CourseSidebarProps> = ({
  course,
  activeLessonId,
  setActiveLessonId,
  expandedModules,
  setExpandedModules,
  isSidebarOpen,
  setIsSidebarOpen,
  onDownloadCertificate
}) => {

  const toggleModule = (modId: number) => {
    setExpandedModules(prev => 
      prev.includes(modId) ? prev.filter(id => id !== modId) : [...prev, modId]
    );
  };

  const getLessonIcon = (lesson: any, isActive: boolean) => {
    if (lesson.is_completed) return <CheckCircle2 size={14} className={isActive ? "text-white" : "text-emerald-500"} />;
    
    const className = isActive ? "text-white" : "text-slate-500";
    if (lesson.lesson_type === "QUIZ") return <HelpCircle size={14} className={className} />;
    if (lesson.lesson_type === "DOCUMENT") return <FileText size={14} className={className} />;
    return <Video size={14} className={className} />;
  };

  const progressPercentage = course.progress_percentage || 0;
  const isEligible = course.is_eligible_for_certificate || false;

  return (
    <>
      <div className={`
        fixed lg:static inset-y-0 right-0 z-50 w-[85%] sm:w-[400px] lg:w-[380px] 
        bg-white dark:bg-slate-950 border-l dark:border-slate-800 flex flex-col
        transform transition-transform duration-300 shadow-2xl lg:shadow-none
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        
        {/* Sidebar Header */}
        <div className="p-5 border-b dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white flex items-center gap-2">
              <Layers size={16} className="text-primary"/> Course Content
            </h3>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white">
              <X size={20} />
            </button>
          </div>

          {/* Progress Section */}
          <div className="space-y-2">
            <div className="flex justify-between items-end">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Your Progress</span>
               <span className="text-xs font-black text-primary">{progressPercentage}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
               <m.div 
                 initial={{ width: 0 }}
                 animate={{ width: `${progressPercentage}%` }}
                 className="h-full bg-primary"
               />
            </div>
            
            {isEligible && onDownloadCertificate && (
              <m.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={onDownloadCertificate}
                className="w-full mt-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
              >
                <Award size={14} /> Claim Certificate
              </m.button>
            )}
          </div>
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
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-200 line-clamp-1">
                    {mod.title}
                  </span>
                </div>
                {expandedModules.includes(mod.id) ? <ChevronUp size={16} className="text-slate-400"/> : <ChevronDown size={16} className="text-slate-400"/>}
              </button>
              
              {/* Lessons List (Animated) */}
              <AnimatePresence>
                {expandedModules.includes(mod.id) && (
                  <m.div 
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
                                : lesson.is_completed
                                  ? 'bg-emerald-500/5 text-slate-700 dark:text-slate-300 hover:bg-emerald-500/10'
                                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-100 dark:hover:border-slate-700'}`}
                          >
                            <div className={`mt-0.5 ${isActive ? 'text-white' : (lesson.is_completed ? 'text-emerald-500' : 'text-slate-400')}`}>
                              {getLessonIcon(lesson, isActive)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-[11px] font-bold leading-tight ${isActive ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                                {lesson.title}
                              </p>
                              <div className="flex items-center gap-2 mt-1.5">
                                <span className={`text-[9px] font-black uppercase tracking-wider ${isActive ? 'text-white/80' : 'text-slate-400'}`}>
                                  {lesson.duration || "10 min"}
                                </span>
                                {lesson.is_completed && !isActive && (
                                  <span className="flex items-center gap-0.5 text-[8px] font-black uppercase text-emerald-500 tracking-tighter">
                                    <Check size={8} strokeWidth={4} /> Completed
                                  </span>
                                )}
                                {isActive && <span className="w-1 h-1 rounded-full bg-white animate-pulse" />}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Overlay Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </>
  );
};

export default CourseSidebar;