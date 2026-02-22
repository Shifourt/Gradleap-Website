import React from "react";
import { Layers, X, ChevronUp, ChevronDown, Video, HelpCircle, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CourseSidebarProps {
  course: any;
  activeLessonId: number | null;
  setActiveLessonId: (id: number) => void;
  expandedModules: number[];
  setExpandedModules: React.Dispatch<React.SetStateAction<number[]>>;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

const CourseSidebar: React.FC<CourseSidebarProps> = ({
  course,
  activeLessonId,
  setActiveLessonId,
  expandedModules,
  setExpandedModules,
  isSidebarOpen,
  setIsSidebarOpen
}) => {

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

  return (
    <>
      <div className={`
        fixed lg:static inset-y-0 right-0 z-50 w-[85%] sm:w-[400px] lg:w-[380px] 
        bg-white dark:bg-slate-950 border-l dark:border-slate-800 flex flex-col
        transform transition-transform duration-300 shadow-2xl lg:shadow-none
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        
        {/* Sidebar Header */}
        <div className="p-5 border-b dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white flex items-center gap-2">
            <Layers size={16} className="text-primary"/> Course Content
          </h3>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white">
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
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-200 line-clamp-1">
                    {mod.title}
                  </span>
                </div>
                {expandedModules.includes(mod.id) ? <ChevronUp size={16} className="text-slate-400"/> : <ChevronDown size={16} className="text-slate-400"/>}
              </button>
              
              {/* Lessons List (Animated) */}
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
                              <p className={`text-[11px] font-bold leading-tight ${isActive ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>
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