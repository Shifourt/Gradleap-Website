import React, { useState } from 'react';
import { Calendar, Clock, ChevronDown, Video, FileText, HelpCircle, ExternalLink, Download } from 'lucide-react';
import { Course } from '@/src/utils/types';
import { m, AnimatePresence } from 'framer-motion';
import { formatDate } from '@/src/utils/format';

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
              <p className="text-xs text-primary font-bold uppercase tracking-widest mt-1">Starts {formatDate(batch.start_date)}</p>
            </div>
            <ChevronDown className={`text-slate-400 transition-transform ${openId === batch.id ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {openId === batch.id && (
              <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="pt-2 pb-6 space-y-2">
                  {batch.live_sessions.map((session, i) => (
                    <div key={session.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] hover:shadow-xl hover:shadow-primary/5 transition-all group/session hover:-translate-y-1">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                          session.session_type === 'DOCUMENT' 
                            ? 'bg-amber-50 text-amber-500' 
                            : session.session_type === 'QUIZ'
                            ? 'bg-rose-50 text-rose-500'
                            : 'bg-primary/10 text-primary'
                        }`}>
                          {session.session_type === 'DOCUMENT' ? (
                            <FileText size={20} />
                          ) : session.session_type === 'QUIZ' ? (
                            <HelpCircle size={20} />
                          ) : (
                            <Video size={20} />
                          )}
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">
                            {session.session_type || 'LIVE SESSION'}
                          </p>
                          <h5 className="font-bold text-slate-900 dark:text-white group-hover/session:text-primary transition-colors line-clamp-1">
                            {session.title}
                          </h5>
                          <div className="flex items-center gap-3 mt-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                            <span className="flex items-center gap-1"><Calendar size={12}/> {formatDate(session.date)}</span>
                            <span className="flex items-center gap-1"><Clock size={12}/> {session.start_time.substring(0, 5)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {session.session_type === 'DOCUMENT' && session.document_file && (
                          <a 
                            href={session.document_file as string} 
                            download 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-6 py-2.5 bg-amber-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-amber-500/20 hover:bg-amber-600 transition-all active:scale-95"
                          >
                            <Download size={14} /> Download Doc
                          </a>
                        )}

                        {session.session_type === 'QUIZ' && session.quiz_details && (
                          <a 
                            href={`/quiz/${session.quiz_details.id}`} 
                            className="flex items-center gap-2 px-6 py-2.5 bg-rose-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-rose-500/20 hover:bg-rose-600 transition-all active:scale-95 text-center"
                          >
                            <HelpCircle size={14} /> Start Exam
                          </a>
                        )}

                        {(!session.session_type || session.session_type === 'LIVE') && (
                          <>
                            {session.meeting_link && !session.is_completed ? (
                              <a 
                                href={session.meeting_link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all active:scale-95"
                              >
                                Join Class <ExternalLink size={12} />
                              </a>
                            ) : session.recording_url ? (
                              <a 
                                href={session.recording_url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg transition-all active:scale-95"
                              >
                                <Video size={14} /> Recording
                              </a>
                            ) : (
                              <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-xl text-[10px] font-bold uppercase tracking-widest">
                                Upcoming
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                  {!batch.live_sessions.length && <p className="text-xs text-slate-400 italic px-4">No sessions added yet.</p>}
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export default LiveBatchSchedule;