import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Loader2, Video, PlayCircle, Layers, } from "lucide-react";

// API Services
import { getCourseBySlug } from "../../api/courseService";
import { getLiveSessionDetails, updateLessonProgress, downloadCertificate } from "../../api/contentService";
import { useNotification } from "../../components/NotificationContext";
import VideoPlayer from "../../components/VideoPlayer";

const LiveRecordingClasses = () => {
  const { courseSlug, batchId } = useParams<{ courseSlug: string; batchId: string }>();

  const [course, setCourse] = useState<any>(null);
  const [loadingCourse, setLoadingCourse] = useState(true);
  const { showNotification } = useNotification();

  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [sessionDetail, setSessionDetail] = useState<any>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // 1. Fetch Course Skeleton for the sidebar
  useEffect(() => {
    const initCourse = async () => {
      if (!courseSlug) return;
      setLoadingCourse(true);
      try {
        const data = await getCourseBySlug(courseSlug);
        setCourse(data);

        // PERMANENT FIX: Match strictly by Batch ID as passed in the URL
        const currentBatch = data.batches?.find((b: any) => b.id.toString() === batchId.toString());

        if (currentBatch?.live_sessions?.length > 0) {
          // Default to the first session that has a recording if possible, otherwise just the first one
          const recordedSession = currentBatch.live_sessions.find((s: any) => s.recording_url) || currentBatch.live_sessions[0];
          setActiveSessionId(recordedSession.id);
        }
      } catch (error) {
        console.error("❌ Failed to load curriculum:", error);
      } finally {
        setLoadingCourse(false);
      }
    };
    initCourse();
  }, [courseSlug, batchId]);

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

  const handleDownloadCert = async () => {
    if (!course?.id) return;
    try {
      showNotification("Generating your certificate...", "info");
      await downloadCertificate(course.id, course.slug);
    } catch (error) {
      showNotification("Failed to download certificate. Please try again.", "error");
    }
  };

  console.log("🔍 LiveRecordingClasses - courseSlug:", courseSlug, "batchId URL param:", batchId);
  console.log("📦 Course State:", course);
  console.log("🎯 Active Session ID:", activeSessionId);
  console.log("📄 Session Detail Info:", sessionDetail);

  if (loadingCourse) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <Loader2 className="animate-spin text-primary" size={40} />
    </div>
  );

  // PERMANENT FIX: Always find the batch by its real Database ID
  const foundBatch = course?.batches?.find((b: any) => b.id.toString() === batchId.toString());

  const sessions = foundBatch?.live_sessions || [];
  console.log("📑 Sessions count found:", sessions.length);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden font-sans text-slate-900 dark:text-slate-100">

      {/* ================= LEFT: CLASSROOM AREA ================= */}
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-white dark:bg-slate-950 relative">

        {/* --- DYNAMIC PLAYER / PLACEHOLDER --- */}
        <div className="w-full aspect-video bg-black relative shadow-2xl z-20 flex items-center justify-center overflow-hidden">
          {loadingDetail ? (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="animate-spin text-primary" size={40} />
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Fetching Recording...</p>
            </div>
          ) : sessionDetail?.recording_url ? (
            <VideoPlayer videoUrl={sessionDetail.recording_url} />
          ) : (
            <div className="text-center p-10">
              <PlayCircle size={64} className="text-slate-500 mx-auto mb-4 opacity-20" />
              <p className="text-slate-400 font-bold">
                {activeSessionId ? "Recording not available for this session yet." : "Select a session from the curriculum."}
              </p>
            </div>
          )}
        </div>

        {/* --- CLASS DETAILS & ACTIONS --- */}
        <div className="p-8 lg:p-12 max-w-4xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-0.5 bg-rose-600/10 text-rose-600 text-[9px] font-black uppercase rounded-md border border-rose-600/20">Live Session</span>
                <span className="text-[10px] text-slate-500 font-bold">{sessionDetail?.date || "No date set"}</span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-black tracking-tighter">
                {sessionDetail?.title || (loadingDetail ? "Loading..." : "Select a session")}
              </h1>
            </div>
          </div>

          <div className="prose dark:prose-invert prose-sm text-slate-500 dark:text-slate-400 max-w-none border-t dark:border-slate-800/50 pt-8">
            <div dangerouslySetInnerHTML={{ __html: sessionDetail?.description || "No session detail available." }} />
          </div>
        </div>
      </div>

      {/* ================= RIGHT: SESSION LIST ================= */}
      <div className="w-full lg:w-[350px] border-l dark:border-slate-800 bg-slate-900/50 flex flex-col backdrop-blur-sm">
        <div className="p-6 border-b dark:border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-10">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
            <Layers size={14} className="text-primary" /> Curriculum
          </h3>
          <p className="text-[10px] text-slate-500 font-bold mt-1 opacity-60">Recorded Live Classes</p>

          {/* Progress & Certificate UI */}
          <div className="mt-6 space-y-3 pt-6 border-t border-slate-800/50">
            <div className="flex justify-between items-end">
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Live Course Progress</span>
              <span className="text-[10px] font-black text-primary">{course?.progress_percentage || 0}%</span>
            </div>
            <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500" 
                style={{ width: `${course?.progress_percentage || 0}%` }}
              />
            </div>
            
            {course?.is_eligible_for_certificate && (
              <button
                onClick={handleDownloadCert}
                className="w-full mt-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[9px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
              >
                Claim Certificate
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {sessions.length > 0 ? (
            sessions.map((session: any) => (
              <button
                key={session.id}
                onClick={() => setActiveSessionId(session.id)}
                className={`w-full flex items-start gap-4 p-4 rounded-2xl transition-all text-left border group
                  ${activeSessionId === session.id
                    ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20 scale-[1.02]'
                    : 'border-slate-800/50 text-slate-500 hover:bg-slate-800 hover:border-slate-700'}`}
              >
                <div className={`mt-0.5 p-2 rounded-lg transition-colors ${activeSessionId === session.id ? 'bg-white/20' : 'bg-slate-800 group-hover:bg-slate-700'}`}>
                  <Video size={16} className={activeSessionId === session.id ? 'text-white' : 'text-primary'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-black leading-snug truncate mb-1">{session.title}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] opacity-70 uppercase font-black tracking-wider">{session.date}</span>
                    <div className="flex gap-1.5 ml-auto">
                      {session.meeting_link && <div className="w-1.5 h-1.5 rounded-full bg-rose-500" title="Live Link" />}
                      {session.recording_url && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" title="Recording Ready" />}
                    </div>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="py-20 text-center px-6">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 opacity-20">
                <Video size={20} className="text-white" />
              </div>
              <p className="text-xs text-slate-500 font-bold">No live sessions found for this batch.</p>
              <p className="text-[10px] text-slate-600 mt-2 leading-relaxed">Try switching to another batch or contact support if this is unexpected.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveRecordingClasses;