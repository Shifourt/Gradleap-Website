import React from "react";
import { Presentation, ArrowRight, Video, Calendar, Search, ExternalLink, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

import { instructorService } from "../../../api/instructorService";
import { Batch } from "../../../utils/adminTypes";
import { useNotification } from "../../../components/NotificationContext";
import { useManagementFilter } from "../../../hooks/management/useManagementFilter";

const InstructorBatches = () => {
  const { showNotification } = useNotification();
  const [batches, setBatches] = React.useState<Batch[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [typeFilter, setTypeFilter] = React.useState('ALL');

  React.useEffect(() => {
    fetchBatches();
  }, []);

  const fetchBatches = async () => {
    try {
      setLoading(true);
      const data = await instructorService.getAssignedBatches();
      setBatches(data);
    } catch (error) {
      console.error("Failed to fetch batches:", error);
      showNotification("Failed to load your assigned batches", "error");
    } finally {
      setLoading(false);
    }
  };

  const filteredBatches = useManagementFilter(
    batches,
    searchTerm,
    ['batch_name', 'slug']
  );

  const getActiveLiveSession = (batch: Batch) => {
    if (!batch.live_sessions || batch.live_sessions.length === 0) return null;
    const now = new Date();
    
    return batch.live_sessions.find(session => {
        if (!session.date || !session.start_time || !session.end_time) return false;
        try {
            const start = new Date(`${session.date}T${session.start_time}`);
            const end = new Date(`${session.date}T${session.end_time}`);
            return now >= start && now <= end;
        } catch (e) {
            return false;
        }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-black tracking-tight dark:text-white">Active Batches 🎓</h1>
        <p className="text-slate-500 font-medium">Tracking performance and schedule for all your assigned sessions.</p>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
         <div className="relative flex-1 w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search batches..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-none rounded-2xl text-xs font-bold outline-none focus:ring-2 ring-blue-500/20 dark:text-white"
            />
         </div>
         <div className="flex gap-2 w-full md:w-auto">
            <select className="bg-slate-50 dark:bg-slate-950 px-4 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 border-none outline-none cursor-pointer">
               <option>All Types</option>
               <option>Live</option>
               <option>Recorded</option>
            </select>
         </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
           <div className="py-20 text-center">
             <div className="w-10 h-10 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
             <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Sycing your classrooms...</p>
           </div>
        ) : filteredBatches.length > 0 ? (
          filteredBatches.map((batch) => (
            <div key={batch.id} className="group bg-white dark:bg-slate-900 p-2 rounded-[2.5rem] border border-slate-50 dark:border-slate-800 hover:border-blue-500/30 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/5">
              <div className="flex flex-col md:flex-row items-center gap-6 p-4">
                {/* Icon/Type */}
                <div className="w-20 h-20 rounded-[2rem] bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center border border-slate-100 dark:border-slate-800 shrink-0">
                  <Presentation className="text-blue-500 mb-1" size={24} />
                  <span className="text-[8px] font-black uppercase tracking-tighter text-slate-400">BATCH</span>
                </div>

                {/* Info */}
                <div className="flex-1 text-center md:text-left">
                  <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{batch.slug || 'N/A'}</div>
                  <h3 className="text-xl font-black dark:text-white leading-tight mb-2">{batch.batch_name}</h3>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-full text-[10px] font-bold text-slate-500">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      {batch.max_students || 0} capacity
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-500/10 rounded-full text-[10px] font-bold text-blue-600">
                       <Calendar size={12} />
                       {batch.start_date ? new Date(batch.start_date).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-2">
                  {(() => {
                    const activeSession = getActiveLiveSession(batch);
                    if (activeSession && activeSession.meeting_link) {
                      return (
                        <a 
                          href={activeSession.meeting_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-3 bg-rose-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-700 transition-all shadow-lg shadow-rose-500/20 flex items-center justify-center gap-2 animate-pulse"
                        >
                          <Video size={14} />
                          Take Class Live
                        </a>
                      );
                    }
                    return null;
                  })()}
                  <Link 
                    to={`/dashboard/teaching/batches/${batch.id}/content`}
                    className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
                  >
                    Manage Hub
                  </Link>
                  <Link 
                    to={`/dashboard/teaching/students?batch=${batch.id}`}
                    className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all shadow-sm flex items-center justify-center gap-2"
                  >
                    Students
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-100 dark:border-slate-800">
             <Search className="mx-auto text-slate-200 mb-4" size={48} />
             <h3 className="text-xl font-black dark:text-white">No batches found</h3>
             <p className="text-slate-500 font-medium max-w-xs mx-auto mt-2">You don't have any active batches assigned to you yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InstructorBatches;
