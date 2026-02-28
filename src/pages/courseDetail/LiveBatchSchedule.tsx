import React, { useState } from 'react';
import { Calendar, Clock, ChevronDown } from 'lucide-react';
import { Course } from '@/src/utils/types';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

interface LiveBatchScheduleProps { course: Course; }

const LiveBatchSchedule: React.FC<LiveBatchScheduleProps> = ({ course }) => {
  const [openId, setOpenId] = useState<number | null>(course.batches?.[0]?.id || null);

  if (!course.batches?.length) return <p className="text-slate-500 italic">Schedule updating soon.</p>;

  return (
    <div className="space-y-2">
      {course.batches.map((batch) => (
        <div key={batch.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0 pb-4">
          <button onClick={() => setOpenId(openId === batch.id ? null : batch.id)} className="w-full flex items-center justify-between py-4 text-left group">
            <div>
              <h4 className="font-black text-lg text-slate-900 dark:text-white group-hover:text-primary transition-colors">{batch.batch_name}</h4>
              <p className="text-xs text-primary font-bold uppercase tracking-widest mt-1">Starts {format(new Date(batch.start_date), 'MMM dd, yyyy')}</p>
            </div>
            <ChevronDown className={`text-slate-400 transition-transform ${openId === batch.id ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {openId === batch.id && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="pt-2 pb-6 space-y-2">
                  {batch.live_sessions.map((session, i) => (
                    <div key={session.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 bg-slate-50 dark:bg-slate-950/50 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                        <span className="text-slate-400 mr-2">{String(i + 1).padStart(2, '0')}</span> {session.title}
                      </span>
                      <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                        <span className="flex items-center gap-1.5"><Calendar size={14} className="text-primary"/> {format(new Date(session.date), 'MMM dd')}</span>
                        <span className="flex items-center gap-1.5"><Clock size={14} className="text-primary"/> {session.start_time}</span>
                      </div>
                    </div>
                  ))}
                  {!batch.live_sessions.length && <p className="text-xs text-slate-400 italic px-4">No sessions added yet.</p>}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export default LiveBatchSchedule;