import React, { useState } from "react";
import { Calendar, Video, PlayCircle, Loader2, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes/routes"; 
import { SmartImage } from "../SmartImage"; 
import { getLiveSessionDetails } from "../../api/contentService";

const LiveOwnedCourseCard = ({ live }: any) => {
  const [loadingJoin, setLoadingJoin] = useState(false);

  // 🛡️ DATA UNPACKER: Finds the data no matter how deep it is nested
  const batch = live.batch || live.course || live; 
  
  // Extract fields safely
  const title = batch.slug || live.title || "Untitled Batch";
  const thumbnail = batch.thumbnail || batch.image || live.thumbnail || "/placeholder.jpg";
  
  // Robust Slug Check (Critical for the 404 error)
  const courseSlug = batch.slug || batch.batch_slug || live.slug || live.id; 

  // Session Logic
  const liveSessions = batch.live_sessions || live.live_sessions || [];
  const upcomingSession = liveSessions.find((s: any) => !s.is_completed) || liveSessions[0];

  const handleJoinClass = async () => {
    if (!upcomingSession?.id) return;
    setLoadingJoin(true);
    try {
      const details = await getLiveSessionDetails(upcomingSession.id);
      if (details.meeting_link) window.open(details.meeting_link, '_blank');
      else alert("Class link is not active yet.");
    } catch (error) {
      alert("Could not join session. Please try again.");
    } finally {
      setLoadingJoin(false);
    }
  };

  return (
    <div className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all h-full">
      
      {/* Thumbnail Area */}
      <div className="relative h-40 w-full bg-slate-200 dark:bg-slate-800">
        <SmartImage
          src={thumbnail}
          alt={title}
          className="h-full w-full object-cover"
        />
        {upcomingSession && (
          <div className="absolute top-2 right-2 bg-red-600 text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded shadow-lg flex items-center gap-1 animate-pulse">
            <Video size={10} /> LIVE
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 dark:text-white mb-1 line-clamp-2 leading-tight">
          {title}
        </h3>
        <p className="text-xs text-slate-500 font-medium mb-4">
           {batch.batch_code || "Batch 01"}
        </p>

        {/* Schedule Info */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wide mb-6 mt-auto">
          <Calendar className="w-3.5 h-3.5 text-primary" />
          <span className="truncate">
             {upcomingSession 
               ? `${upcomingSession.date || 'Today'} • ${upcomingSession.start_time || 'TBA'}` 
               : "No Upcoming Class"}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handleJoinClass}
            disabled={loadingJoin || !upcomingSession}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all
              ${!upcomingSession 
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed' 
                : 'bg-rose-600 text-white hover:bg-rose-700 shadow-lg shadow-rose-500/20'}`}
          >
            {loadingJoin ? <Loader2 size={14} className="animate-spin" /> : <Video size={14} />}
            {loadingJoin ? 'Connecting...' : 'Join Class Now'}
          </button>

          <Link
            to={`/dashboard/courses/${courseSlug}`}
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