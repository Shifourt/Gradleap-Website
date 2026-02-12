import React, { useState } from "react";
import { ArrowRight, Calendar, Video, PlayCircle, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes/routes";
import { SmartImage } from "../SmartImage";
import { getLiveSessionDetails } from "../../api/contentService"; // Ensure path

const LiveOwnedCourseCard = ({ live }: any) => {
  const [loadingJoin, setLoadingJoin] = useState(false);

  // 1. Find the active/next session from the list (which likely has no link yet)
  const activeBatch = live.batches?.[0];
  const liveSessions = activeBatch?.live_sessions || [];
  
  // Find the first session that isn't completed
  const upcomingSession = liveSessions.find((s: any) => !s.is_completed) || liveSessions[0];

  // 2. Handle the Secure Join
  const handleJoinClass = async () => {
    if (!upcomingSession?.id) return;
    
    setLoadingJoin(true);
    try {
      // Securely fetch the link using the ID
      const details = await getLiveSessionDetails(upcomingSession.id);
      
      if (details.meeting_link) {
        window.open(details.meeting_link, '_blank');
      } else {
        alert("The meeting link is not active yet. Please check back closer to the start time.");
      }
    } catch (error) {
      console.error("Join failed", error);
      alert("Failed to join session. Please refresh and try again.");
    } finally {
      setLoadingJoin(false);
    }
  };

  return (
    <div className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all h-full">
      
      <div className="relative h-40 w-full">
        <SmartImage
          src={live.thumbnail}
          alt={live.title}
          maxSizeKB={100}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* We assume if there is an upcoming session today, it's "Live Now" or "Soon" */}
        {upcomingSession && (
          <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md shadow-lg flex items-center gap-1">
            <Video size={10} className="text-rose-500" /> 
            {upcomingSession.date}
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 leading-tight">
          {live.title}
        </h3>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wide mb-6 mt-auto">
          <Calendar className="w-3.5 h-3.5 text-primary" />
          <span className="truncate">
             {upcomingSession ? `${upcomingSession.start_time}` : "No Upcoming Class"}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {/* SECURE JOIN BUTTON */}
          <button
            onClick={handleJoinClass}
            disabled={loadingJoin || !upcomingSession}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
              ${loadingJoin ? 'bg-slate-100 text-slate-400' : 'bg-rose-600 text-white hover:bg-rose-700 shadow-lg shadow-rose-500/20'}`}
          >
            {loadingJoin ? <Loader2 size={14} className="animate-spin" /> : <Video size={14} />}
            {loadingJoin ? 'Getting Link...' : 'Join Class Now'}
          </button>

          <Link
            to={ROUTES.LIVE_COURSE_VIDEOS(live.slug)}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            <PlayCircle size={14} className="text-primary" /> Watch Recordings
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LiveOwnedCourseCard;