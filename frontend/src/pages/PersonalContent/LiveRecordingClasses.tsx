import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Loader2, Video, PlayCircle, Layers, FileText, Download, HelpCircle, Award, CheckCircle2 } from "lucide-react";

// API Services
import { getCourseBySlug } from "../../api/courseService";
import { getLiveSessionDetails, updateLessonProgress, downloadCertificate } from "../../api/contentService";
import { getMediaUrl } from "../../utils/mediaUrl";
import { useNotification } from "../../components/NotificationContext";
import VideoPlayer from "../../components/VideoPlayer";
import QuizViewer from "../../components/Quiz/QuizViewer";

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

        // AUTO-MARK AS COMPLETED for standalone sessions
        const shouldAutoMark =
          (data.session_type === 'DOCUMENT' || (data.session_type === 'QUIZ' && data.result?.passed)) &&
          !data.is_completed;

        if (shouldAutoMark) {
          handleMarkAsCompleted(data.id, true);
        }
      } catch (error) {
        console.error("❌ Failed to fetch session links:", error);
      } finally {
        setLoadingDetail(false);
      }
    };

    fetchSessionData();
  }, [activeSessionId]);

  const handleMarkAsCompleted = async (sessionId: number, silent = false) => {
    try {
      await updateLessonProgress(sessionId, true, true);
      if (!silent) showNotification("Session marked as completed!", "success");

      // Refresh course data to update checkmarks and progress bar
      if (courseSlug) {
        const updatedData = await getCourseBySlug(courseSlug, true);
        setCourse(updatedData);
      }
    } catch (error) {
      if (!silent) showNotification("Failed to update progress", "error");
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

  const sessions = [...(foundBatch?.live_sessions || [])].sort((a: any, b: any) => (a.order || 0) - (b.order || 0));
  console.log("📑 Sessions count found:", sessions.length);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden font-sans text-slate-900 dark:text-slate-100">

      {/* ================= LEFT: CLASSROOM AREA ================= */}
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-white dark:bg-slate-950 relative">

        {/* --- DYNAMIC PLAYER / PLACEHOLDER --- */}
        <div className={`w-full relative z-20 flex items-center justify-center overflow-y-auto ${sessionDetail?.session_type === 'QUIZ' ? 'bg-slate-50 dark:bg-slate-950 p-4 md:p-6 min-h-[400px]' : 'aspect-video bg-black shadow-2xl overflow-hidden'}`}>
          {loadingDetail ? (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="animate-spin text-primary" size={40} />
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Fetching Content...</p>
            </div>
          ) : sessionDetail ? (
            <div className="w-full h-full flex items-center justify-center">
              {/* LIVE / RECORDING TYPE */}
              {(sessionDetail.session_type === 'LIVE' || !sessionDetail.session_type) && (
                sessionDetail.recording_url ? (
                  <VideoPlayer videoUrl={sessionDetail.recording_url} />
                ) : (
                  <div className="text-center p-10">
                    <PlayCircle size={64} className="text-slate-500 mx-auto mb-4 opacity-20" />
                    <p className="text-slate-400 font-bold">Recording not available for this session yet.</p>
                  </div>
                )
              )}

              {/* DOCUMENT TYPE */}
              {sessionDetail.session_type === 'DOCUMENT' && (
                <div className="text-center p-10">
                  <FileText size={64} className="text-slate-700 dark:text-slate-300 mx-auto mb-6" />
                  <h2 className="text-2xl text-slate-900 dark:text-white font-bold mb-6">{sessionDetail.title}</h2>
                  {sessionDetail.document_file ? (
                    <button
                      onClick={async () => {
                        try {
                          const fileUrl = getMediaUrl(sessionDetail!.document_file!) || '';
                          const response = await fetch(fileUrl);
                          const blob = await response.blob();
                          const url = window.URL.createObjectURL(blob);
                          const link = document.createElement('a');
                          link.href = url;

                          // SMART FILENAME: title_of_session.extension
                          const extension = sessionDetail!.document_file!.split('.').pop();
                          const safeTitle = sessionDetail!.title.toLowerCase().replace(/[^a-z0-9]/g, '_');
                          link.setAttribute('download', `${safeTitle}.${extension}`);

                          document.body.appendChild(link);
                          link.click();
                          link.parentNode?.removeChild(link);
                        } catch (error) {
                          showNotification("Failed to download file.", "error");
                        }
                      }}
                      className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all shadow-lg shadow-primary/20"
                    >
                      <Download size={16} /> Download Material
                    </button>
                  ) : (
                    <p className="text-slate-500 font-bold italic text-sm">No document file attached.</p>
                  )}
                </div>
              )}

              {/* QUIZ TYPE */}
              {sessionDetail.session_type === 'QUIZ' && (
                <div className="w-full max-w-4xl mx-auto py-8 px-4">
                  <QuizViewer
                    lesson={sessionDetail}
                    type="live"
                    onComplete={() => {
                      showNotification("Quiz assessment submitted successfully!", "success");
                    }}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="text-center p-10">
              <PlayCircle size={64} className="text-slate-500 mx-auto mb-4 opacity-20" />
              <p className="text-slate-400 font-bold">Select a session from the curriculum.</p>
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
              <h1 className="text-xl md:text-2xl lg:text-3xl font-black tracking-tighter leading-tight">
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
      <div className="w-full lg:w-[350px] border-l border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex flex-col backdrop-blur-sm">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-10">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
            <Layers size={14} className="text-primary" /> Curriculum
          </h3>
          <p className="text-[10px] text-slate-500 font-bold mt-1 opacity-60">Recorded Live Classes</p>

          {/* Progress & Certificate UI */}
          <div className="mt-6 space-y-3 pt-6 border-t border-slate-800/50">
            <div className="flex justify-between items-end">
              <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Live Course Progress</span>
              <span className="text-[10px] font-black text-primary">{course?.progress_percentage || 0}%</span>
            </div>
            <div className="h-1 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${course?.progress_percentage || 0}%` }}
              />
            </div>

            {course?.is_eligible_for_certificate && (
              <button
                onClick={async () => {
                  if (!course?.id) return;
                  try {
                    showNotification("Generating your certificate...", "info");
                    await downloadCertificate(course.id, course.slug);
                  } catch (error) {
                    showNotification("Failed to download certificate. Please try again.", "error");
                  }
                }}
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
                    ? 'bg-white dark:bg-slate-800 border-primary shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] dark:shadow-none scale-[1.02]'
                    : 'bg-transparent border-transparent text-slate-500 hover:bg-white dark:hover:bg-slate-800/50 hover:border-slate-200 dark:hover:border-slate-700'}`}
              >
                <div className={`mt-0.5 p-2 rounded-lg transition-colors ${activeSessionId === session.id ? 'bg-primary/10 text-primary' : 'bg-slate-100 dark:bg-slate-800 group-hover:bg-slate-200 dark:group-hover:bg-slate-700'}`}>
                  {session.session_type === 'DOCUMENT' ? (
                    <FileText size={16} className={activeSessionId === session.id ? 'text-white' : 'text-amber-500'} />
                  ) : session.session_type === 'QUIZ' ? (
                    <HelpCircle size={16} className={activeSessionId === session.id ? 'text-white' : 'text-rose-500'} />
                  ) : (
                    <Video size={16} className={activeSessionId === session.id ? 'text-white' : 'text-primary'} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-[11px] font-black leading-snug truncate mb-1 ${activeSessionId === session.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>{session.title}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] opacity-70 uppercase font-black tracking-wider text-slate-400">{session.date}</span>
                    <div className="flex gap-1.5 ml-auto items-center">
                      {session.is_completed && <CheckCircle2 size={12} className="text-emerald-500" />}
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