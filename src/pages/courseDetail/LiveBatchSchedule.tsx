// components/LiveBatchSchedule.tsx
import React, { useState } from 'react';
import { Calendar, Clock, Video, ChevronDown, Users } from 'lucide-react';
import { Course } from '@/src/utils/types';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns'; // Make sure to install: npm install date-fns

interface LiveBatchScheduleProps {
  course: Course;
}

const LiveBatchSchedule: React.FC<LiveBatchScheduleProps> = ({ course }) => {
  const [openBatchId, setOpenBatchId] = useState<number | null>(
    course.batches && course.batches.length > 0 ? course.batches[0].id : null
  );

  const toggleBatch = (id: number) => {
    setOpenBatchId(openBatchId === id ? null : id);
  };

  return (
    <section>
      <h3 className="text-2xl font-black mb-8 dark:text-white tracking-tighter uppercase">
        Active Batches & Schedule
      </h3>
      
      {(!course.batches || course.batches.length === 0) ? (
        <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl text-center text-slate-500">
          No active batches scheduled at the moment.
        </div>
      ) : (
        <div className="space-y-6">
          {course.batches.map((batch) => (
            <div key={batch.id} className="border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden">
              
              {/* Batch Header */}
              <div 
                className="bg-slate-50 dark:bg-slate-900 p-6 cursor-pointer"
                onClick={() => toggleBatch(batch.id)}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                        {batch.batch_name}
                      </span>
                      <span className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                        <Users size={14} /> {batch.max_students} Seats
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                       <span className="flex items-center gap-1.5">
                         <Calendar size={14} className="text-primary"/> 
                         Start: {format(new Date(batch.start_date), 'MMM dd, yyyy')}
                       </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                       {batch.is_discounted ? (
                         <>
                           <span className="block text-slate-400 line-through text-xs font-bold">৳{Number(batch.price).toLocaleString()}</span>
                           <span className="block text-xl font-black text-primary">৳{Number(batch.discounted_price).toLocaleString()}</span>
                         </>
                       ) : (
                         <span className="block text-xl font-black text-primary">৳{Number(batch.price).toLocaleString()}</span>
                       )}
                    </div>
                    <ChevronDown className={`text-slate-400 transition-transform ${openBatchId === batch.id ? 'rotate-180' : ''}`} />
                  </div>
                </div>
              </div>

              {/* Live Sessions Dropdown */}
              <AnimatePresence>
                {openBatchId === batch.id && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-white dark:bg-slate-950">
                      <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Live Session Schedule</h4>
                      
                      <div className="space-y-3">
                        {batch.live_sessions.map((session, idx) => (
                          <div key={session.id} className="flex items-start gap-4 p-4 border border-slate-100 dark:border-slate-800 rounded-2xl hover:border-primary/30 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-900/20 text-rose-600 flex flex-col items-center justify-center shrink-0">
                               <span className="text-[10px] font-bold uppercase">{format(new Date(session.date), 'MMM')}</span>
                               <span className="text-lg font-black leading-none">{format(new Date(session.date), 'dd')}</span>
                            </div>
                            
                            <div className="flex-1">
                              <h5 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
                                {idx + 1}. {session.title}
                              </h5>
                              <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                                <span className="flex items-center gap-1">
                                  <Clock size={12} /> 
                                  {session.start_time} - {session.end_time}
                                </span>
                                {session.is_completed ? (
                                  <span className="text-emerald-500 font-bold">Completed</span>
                                ) : (
                                  <span className="text-rose-500 font-bold flex items-center gap-1">
                                    <Video size={12}/> Upcoming
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                        {batch.live_sessions.length === 0 && (
                           <div className="text-center py-4 text-slate-400 text-sm">Schedule updating soon...</div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default LiveBatchSchedule;