import React from "react";
import { ArrowRight, Calendar, Video, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes/routes";
import { SmartImage } from "../SmartImage";

const LiveOwnedCourseCard = ({ live }: any) => {
  // Logic to find active session
  const activeBatch = live.batches?.[0];
  const liveSessions = activeBatch?.live_sessions || [];
  
  const sessionWithLink = liveSessions.find((s: any) => s.meeting_link || s.link);
  const displaySession = sessionWithLink || liveSessions[0];
  const googleMeetLink = displaySession?.meeting_link || displaySession?.link;

  return (
    <div className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all h-full">
      
      {/* Image Section */}
      <div className="relative h-40 w-full">
        <SmartImage
          src={live.thumbnail}
          alt={live.title}
          maxSizeKB={100}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* 'Live Now' Badge */}
        {googleMeetLink && (
          <div className="absolute top-2 right-2 bg-rose-600 text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md animate-pulse shadow-lg flex items-center gap-1">
            <Video size={10} /> Live Now
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 leading-tight">
          {live.title}
        </h3>

        {/* Metadata: Next Session Info */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wide mb-6 mt-auto">
          <Calendar className="w-3.5 h-3.5 text-primary" />
          <span className="truncate">
             {displaySession ? `${displaySession.date} • ${displaySession.start_time}` : "Schedule TBA"}
          </span>
        </div>

        {/* Action Buttons Stack */}
        <div className="flex flex-col gap-3">
          {googleMeetLink ? (
            <a
              href={googleMeetLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-rose-600 text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-rose-700 transition-all active:scale-95"
            >
              <Video size={14} /> Join Class Now
            </a>
          ) : (
             <div className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-xl font-bold text-[10px] uppercase tracking-widest text-center">
                Class Not Started
             </div>
          )}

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