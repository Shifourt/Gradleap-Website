// components/RecordedCurriculum.tsx
import React, { useState } from 'react';
import { ChevronDown, PlayCircle, Lock } from 'lucide-react';
import { Course } from '@/src/utils/types';
import { motion, AnimatePresence } from 'framer-motion';

interface RecordedCurriculumProps {
  course: Course;
}

const RecordedCurriculum: React.FC<RecordedCurriculumProps> = ({ course }) => {
  const [openModuleId, setOpenModuleId] = useState<number | null>(null);

  const toggleModule = (id: number) => {
    setOpenModuleId(openModuleId === id ? null : id);
  };

  return (
    <section>
      <h3 className="text-2xl font-black mb-8 dark:text-white tracking-tighter uppercase">
        Syllabus & Curriculum
      </h3>
      <div className="space-y-4">
        {course.modules?.map((module, idx) => (
          <div key={module.id} className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden transition-all">
            
            {/* Header / Trigger */}
            <button 
              onClick={() => toggleModule(module.id)}
              className="w-full flex items-center gap-4 p-6 text-left hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <span className="font-black text-sm">{idx + 1}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-lg text-slate-900 dark:text-white leading-tight">
                  {module.title}
                </h4>
                <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">
                  {module.lessons?.length || 0} Lessons
                </p>
              </div>
              <ChevronDown 
                className={`text-slate-400 transition-transform duration-300 ${openModuleId === module.id ? 'rotate-180' : ''}`} 
              />
            </button>

            {/* Dropdown Content */}
            <AnimatePresence>
              {openModuleId === module.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950/50 p-4">
                    <div className="space-y-2">
                      {module.lessons?.map((lesson) => (
                        <div key={lesson.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                          {lesson.is_preview ? (
                            <PlayCircle size={18} className="text-emerald-500 shrink-0" />
                          ) : (
                            <Lock size={18} className="text-slate-400 shrink-0" />
                          )}
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300 line-clamp-1">
                            {lesson.title}
                          </span>
                          {lesson.is_preview && (
                            <span className="ml-auto text-[10px] uppercase font-black text-emerald-500 tracking-widest border border-emerald-500/20 px-2 py-0.5 rounded">Preview</span>
                          )}
                        </div>
                      ))}
                      {(!module.lessons || module.lessons.length === 0) && (
                        <p className="text-sm text-slate-400 italic p-2">No lessons available yet.</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecordedCurriculum;