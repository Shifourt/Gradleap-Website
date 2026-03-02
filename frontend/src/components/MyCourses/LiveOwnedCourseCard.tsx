import React, { useState, useEffect } from "react";
import { PlayCircle, Video, Calendar, Loader2, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { SmartImage } from "../SmartImage"; 
import { getLiveSessionDetails } from "../../api/contentService";

const LiveOwnedCourseCard = ({ live }: any) => {
  const [joinLink, setJoinLink] = useState<string | null>(null);
  const [loadingLink, setLoadingLink] = useState(false);

  // The backend wraps the data inside a `batch` object for live courses
  const batch = live.batch || live.course || live; 
  
  // ✅ UNPACK DATA EXACTLY AS IT APPEARS IN YOUR CONSOLE
  const title = batch.course_title || batch.title || live.title || "Untitled Course";
  const thumbnail = batch.course_thumbnail || batch.thumbnail || batch.image || live.thumbnail || "/placeholder.jpg";
  const batchName = batch.batch_name || batch.batch_code || "Enrolled Batch";
  
  const courseSlug = batch.course?.slug || batch.slug || batch.batch_slug || "";
  const batchId = batch.id || live.id; 

  // FIND ACTIVE SESSION
  const liveSessions = batch.live_sessions || live.live_sessions || [];
  const now = new Date();
  
  const checkIsLive = (session: any) => {
    if (!session?.date || !session?.start_time || !session?.end_time) return false;
    try {
      const start = new Date(`${session.date}T${session.start_time}`);
      const end = new Date(`${session.date}T${session.end_time}`);
      return now >= start && now <= end;
    } catch (e) { return false; }
  };

  let targetSession = liveSessions.find((s: any) => checkIsLive(s));
  const isLiveNow = !!targetSession;

  if (!targetSession) {
    targetSession = liveSessions.find((s: any) => {
      const start = new Date(`${s.date}T${s.start_time}`);
      return start > now && !s.is_completed;
    });
  }
  
  const displaySession = targetSession || liveSessions[0];

  // FETCH THE HIDDEN LINK
  useEffect(() => {
    if (displaySession?.id) {
      const fetchLink = async () => {
        setLoadingLink(true);
        try {
          const details = await getLiveSessionDetails(displaySession.id);
          if (details.meeting_link) {
            setJoinLink(details.meeting_link);
          }
        } catch (error) {
          console.error("Failed to fetch meeting link", error);
        } finally {
          setLoadingLink(false);
        }
      };
      
      fetchLink();
    }
  }, [displaySession?.id]);

  return (
    <div className={`group flex flex-col bg-white dark:bg-slate-900 border rounded-2xl overflow-hidden hover:shadow-lg transition-all h-full ${isLiveNow ? 'border-rose-500 shadow-rose-500/20' : 'border-slate-100 dark:border-slate-800'}`}>
      
      {/* THUMBNAIL */}
      <div className="relative h-40 w-full bg-slate-100 dark:bg-slate-800">
        <SmartImage src={thumbnail} alt={title} className="h-full w-full object-cover" />
        {isLiveNow && (
           <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-rose-600 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md shadow-sm animate-pulse">
             <span className="w-1.5 h-1.5 rounded-full bg-white" /> Live Now
           </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 dark:text-white mb-1 line-clamp-2 leading-tight">
          {title}
        </h3>
        <p className="text-xs text-slate-500 font-bold mb-4">
           {batchName}
        </p>

        {/* TIME */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wide mb-6 mt-auto">
          <Calendar className="w-3.5 h-3.5 text-primary" />
          <span className={`${isLiveNow ? 'text-rose-600' : ''}`}>
             {displaySession 
               ? `${displaySession.date} • ${displaySession.start_time?.slice(0,5)}` 
               : "No Upcoming Class"}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          
          {/* SMART JOIN BUTTON */}
          {isLiveNow ? (
             loadingLink ? (
                <button disabled className="w-full flex items-center justify-center gap-2 py-3 bg-rose-50 text-rose-400 rounded-xl font-bold text-[10px] uppercase tracking-widest">
                  <Loader2 size={14} className="animate-spin" /> Getting Link...
                </button>
             ) : joinLink ? (
                <a
                  href={joinLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-rose-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-700 transition-all shadow-lg shadow-rose-500/30"
                >
                  <Video size={16} className="animate-pulse" /> Join Live Class
                </a>
             ) : (
                <button disabled className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl font-bold text-[10px] uppercase tracking-widest cursor-not-allowed border border-rose-200">
                  <AlertCircle size={14} className="text-rose-500" /> Link Pending
                </button>
             )
          ) : (
            <button disabled className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-xl font-bold text-[10px] uppercase tracking-widest cursor-not-allowed">
              <Video size={14} /> Class Not Live
            </button>
          )}

          {/* WATCH RECORDINGS */}
          <Link
            to={`/dashboard/live-recordings/${courseSlug}/${batchId}`} 
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
          >
            <PlayCircle size={14} className="text-primary" /> Watch Recordings
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LiveOwnedCourseCard;