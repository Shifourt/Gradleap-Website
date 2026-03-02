import React, { useState } from 'react';
import { ChevronDown, PlayCircle, Lock } from 'lucide-react';
import { Course } from '@/src/utils/types';
import { motion, AnimatePresence } from 'framer-motion';

interface RecordedCurriculumProps { course: Course; }

const RecordedCurriculum: React.FC<RecordedCurriculumProps> = ({ course }) => {
  const [openId, setOpenId] = useState<number | null>(course.modules?.[0]?.id || null);

  if (!course.modules?.length) return <p className="text-slate-500 italic">Curriculum updating soon.</p>;

  return (
    <div className="space-y-2">
      {course.modules.map((module, idx) => (
        <div key={module.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0 pb-4">
          <button onClick={() => setOpenId(openId === module.id ? null : module.id)} className="w-full flex items-center justify-between py-4 text-left group">
            <div className="flex items-center gap-4">
              <span className="text-primary/30 font-black text-2xl">{String(idx + 1).padStart(2, '0')}</span>
              <div>
                <h4 className="font-black text-lg text-slate-900 dark:text-white group-hover:text-primary transition-colors">{module.title}</h4>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">{module.lessons?.length || 0} Lessons</p>
              </div>
            </div>
            <ChevronDown className={`text-slate-400 transition-transform ${openId === module.id ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {openId === module.id && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="pt-2 pb-6 space-y-1">
                  {module.lessons?.map((lesson) => (
                    <div key={lesson.id} className="flex items-center gap-3 p-3 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50 rounded-xl transition-colors">
                      {lesson.is_preview ? <PlayCircle size={16} className="text-emerald-500 shrink-0" /> : <Lock size={16} className="text-slate-300 dark:text-slate-700 shrink-0" />}
                      <span className="flex-1 line-clamp-1">{lesson.title}</span>
                      {lesson.is_preview && <span className="text-[9px] uppercase font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">Preview</span>}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export default RecordedCurriculum;