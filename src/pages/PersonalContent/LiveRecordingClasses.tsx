import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Loader2, Video, PlayCircle, Layers, ExternalLink, Play } from "lucide-react";

// API Services
import { getCourseBySlug } from "../../api/courseService";
import { getLiveSessionDetails } from "../../api/contentService"; 
import VideoPlayer from "../../components/VideoPlayer";

const LiveRecordingClasses = () => {
  const { batchId } = useParams<{ batchId: string }>();
  
  const [course, setCourse] = useState<any>(null);
  const [loadingCourse, setLoadingCourse] = useState(true);
  
  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [sessionDetail, setSessionDetail] = useState<any>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // 1. Fetch Course Skeleton for the sidebar
  useEffect(() => {
    const initCourse = async () => {
      setLoadingCourse(true);
      try {
        // Replace with your dynamic slug logic if needed
        const data = await getCourseBySlug("business-language-communication");
        setCourse(data);

        const currentBatch = data.batches?.find((b: any) => b.id.toString() === batchId);
        if (currentBatch?.live_sessions?.length > 0) {
          setActiveSessionId(currentBatch.live_sessions[0].id);
        }
      } catch (error) {
        console.error("❌ Failed to load curriculum:", error);
      } finally {
        setLoadingCourse(false);
      }
    };
    initCourse();
  }, [batchId]);

  // 2. Fetch specific Live Session details (Both links)
  useEffect(() => {
    if (!activeSessionId) return;

    const fetchSessionData = async () => {
      setLoadingDetail(true);
      try {
        const data = await getLiveSessionDetails(activeSessionId);
        setSessionDetail(data);
      } catch (error) {
        console.error("❌ Failed to fetch session links:", error);
      } finally {
        setLoadingDetail(false);
      }
    };

    fetchSessionData();
  }, [activeSessionId]);

  if (loadingCourse) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <Loader2 className="animate-spin text-primary" size={40} />
    </div>
  );

  const sessions = course?.batches?.find((b: any) => b.id.toString() === batchId)?.live_sessions || [];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden font-sans">
      
      {/* ================= LEFT: CLASSROOM AREA ================= */}
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-white dark:bg-slate-950 relative">
        
        {/* --- DYNAMIC PLAYER / PLACEHOLDER --- */}
        <div className="w-full aspect-video bg-black relative shadow-2xl z-20 flex items-center justify-center overflow-hidden">
          {loadingDetail ? (
            <Loader2 className="animate-spin text-primary" size={32} />
          ) : sessionDetail?.recording_url ? (
            <VideoPlayer videoUrl={sessionDetail.recording_url} />
          ) : (
            <div className="text-center p-10">
              <PlayCircle size={64} className="text-slate-800 mx-auto mb-4 opacity-20" />
              <p className="text-slate-500 font-bold">Recording not available yet.</p>
            </div>
          )}
        </div>

        {/* --- CLASS DETAILS & ACTIONS --- */}
        <div className="p-8 lg:p-12 max-w-4xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-0.5 bg-rose-100 text-rose-600 text-[9px] font-black uppercase rounded-md">Live Session</span>
                <span className="text-[10px] text-slate-500 font-bold">{sessionDetail?.date}</span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-black dark:text-white tracking-tighter">
                {sessionDetail?.title || "Select a session"}
              </h1>
            </div>
          </div>

          <div className="prose dark:prose-invert prose-sm text-slate-500 max-w-none border-t dark:border-slate-800 pt-8">
             <div dangerouslySetInnerHTML={{ __html: sessionDetail?.description || "No session notes available." }} />
          </div>
        </div>
      </div>

      {/* ================= RIGHT: SESSION LIST ================= */}
      <div className="w-full lg:w-[350px] border-l dark:border-slate-800 bg-slate-900/50 flex flex-col">
        <div className="p-5 border-b dark:border-slate-800 bg-slate-950">
          <h3 className="text-xs font-black uppercase tracking-widest text-white flex items-center gap-2">
            <Layers size={16} className="text-primary"/> Curriculum
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {sessions.map((session: any) => (
            <button 
              key={session.id} 
              onClick={() => setActiveSessionId(session.id)}
              className={`w-full flex items-start gap-3 p-4 rounded-xl transition-all text-left border
                ${activeSessionId === session.id 
                  ? 'bg-primary border-primary text-white shadow-lg' 
                  : 'border-slate-800 text-slate-500 hover:bg-slate-800'}`}
            >
              <Video size={16} className="mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold leading-tight truncate">{session.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] opacity-70 uppercase font-black">{session.date}</span>
                  {/* Visual indicators for sidebar */}
                  <div className="flex gap-1">
                    {session.meeting_link && <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" title="Live Link Available" />}
                    {session.recording_url && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" title="Recording Available" />}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveRecordingClasses;