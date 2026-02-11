import React from "react";
import { Calendar, Clock, Video, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes/routes";
import { SmartImage } from "../SmartImage"; // Adjust the path to where your SmartImage is saved

const LiveOwnedCourseCard = ({ live }: any) => {
  // ১. আপনার JSON-এ ফিল্ডটির নাম 'live_sessions', 'sessions' নয়
  const activeBatch = live.batches?.[0];
  const liveSessions = activeBatch?.live_sessions || [];
  
  // ২. আপনার দেওয়া JSON রেসপন্সে কোনো 'link' বা 'meeting_link' ফিল্ড নেই। 
  const sessionWithLink = liveSessions.find((s: any) => s.meeting_link || s.link);
  const displaySession = sessionWithLink || liveSessions[0];

  const googleMeetLink = displaySession?.meeting_link || displaySession?.link;

  return (
    <div className="group relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-6 transition-all duration-500">
      
      {/* ডিবাগ মেসেজ (লিঙ্ক না পেলে এটি দেখাবে) */}
      {!googleMeetLink && (
        <div className="text-[10px] text-red-500 font-bold mb-2">
          API Note: No meeting_link found in live_sessions array.
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        {/* --- Image Container --- */}
        <div className="relative shrink-0">
          {/* ENFORCED CONDITION: SmartImage with 100KB limit */}
          <SmartImage 
            src={live.thumbnail} 
            alt={live.title} 
            maxSizeKB={100}
            className="w-full lg:w-64 h-40 object-cover rounded-2xl shadow-lg" 
          />
        </div>

        {/* --- Content Area --- */}
        <div className="flex-1 flex flex-col justify-between py-1">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                {activeBatch?.batch_name || "Interactive Batch"}
              </span>
              
              {displaySession && (
                <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg">
                  Next: {displaySession.date} at {displaySession.start_time}
                </span>
              )}
            </div>
            
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
              {live.title}
            </h3>

            <div className="flex flex-wrap gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <span className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 rounded-xl">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                {displaySession?.date || "Scheduled"}
              </span>
              <span className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 rounded-xl">
                <Clock className="w-3.5 h-3.5 text-primary" />
                {displaySession?.start_time || "TBA"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            {googleMeetLink ? (
              <a
                href={googleMeetLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-slate-900 transition-all active:scale-95"
              >
                <Video className="w-4 h-4" />
                Join Live Now
              </a>
            ) : (
              <div className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-xl font-black text-[10px] uppercase tracking-widest cursor-not-allowed">
                <Video className="w-4 h-4" />
                No Live Link Available
              </div>
            )}

            <Link
              to={ROUTES.LIVE_COURSE_VIDEOS(live.slug)}
              className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all"
            >
              <PlayCircle className="w-4 h-4 text-primary" />
              Watch Recordings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveOwnedCourseCard;