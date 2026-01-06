import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  PlayCircle, Calendar, Clock, ArrowLeft, 
  MessageSquare, Share2, Info, Download,
  Youtube, MonitorPlay, Users
} from "lucide-react";
import { MOCK_LIVE_COURSE_CONTENT } from "../../utils/constants";
import VideoPlayer from "../../components/VideoPlayer";

const LiveCourseClasses = () => {
  const { slug } = useParams<{ slug: string }>();
  const [activeTab, setActiveTab] = useState("chat");

  const liveContent = slug ? MOCK_LIVE_COURSE_CONTENT[slug] : null;

  // Initialize with first session safely
  const [activeSession, setActiveSession] = useState(
    liveContent?.sessions[0]
  );

  // Auto-scroll to top when session changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSession]);

  if (!liveContent) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-full mb-4">
            <Youtube className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Recorded sessions not found</h2>
        <p className="text-slate-500 mb-6 text-center">We couldn't find any archives for this specific live course.</p>
        <Link to="/courses/live" className="px-6 py-2 bg-primary text-white rounded-xl font-bold">
          Back to Live Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col">
      
      {/* 1. TOP NAV / HEADER */}
      <nav className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/courses/live" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition">
            <ArrowLeft className="w-5 h-5 text-slate-500" />
          </Link>
          <div className="hidden sm:block">
            <h1 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
              Live Archive: {liveContent.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full text-[10px] font-black uppercase">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                Recorded
            </div>
        </div>
      </nav>

      <div className="flex flex-col lg:flex-row flex-1">
        
        {/* 2. MAIN PLAYER SECTION */}
        <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 lg:h-[calc(100vh-64px)]">
          
          {/* Cinema Player Container */}
          <div className="bg-black w-full aspect-video shadow-2xl relative">
            <VideoPlayer videoUrl={activeSession.videoUrl} />
          </div>

          {/* Session Details */}
          <div className="max-w-5xl mx-auto p-6 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase rounded tracking-wider">
                           Session {activeSession.id}
                        </span>
                        <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                            <Calendar className="w-3.5 h-3.5" />
                            {activeSession.date || "March 15, 2025"}
                        </div>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                        {activeSession.title}
                    </h2>
                </div>
            </div>

            {/* Content Tabs */}
            <div className="flex items-center gap-6 border-b border-slate-200 dark:border-slate-800 mb-6">
                {[
                  { id: "info", label: "Session Info", icon: Info },
                  { id: "chat", label: "Community Talk", icon: MessageSquare }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 pb-4 text-sm font-bold transition relative ${
                            activeTab === tab.id ? "text-primary" : "text-slate-400 hover:text-slate-600"
                        }`}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                        {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />}
                    </button>
                ))}
            </div>

            <div className="min-h-[200px]">
                {activeTab === "info" && (
                    <div className="animate-in fade-in slide-in-from-bottom-2">
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                            {activeSession.description || "In this live session, we discussed real-world implementation strategies and answered student Q&A. This recording includes the full technical deep-dive and the interactive coding portion."}
                        </p>
                    </div>
                )}
                {activeTab === "chat" && (
                    <div className="bg-slate-100 dark:bg-slate-900 rounded-2xl p-8 text-center animate-in zoom-in-95 duration-300">
                        <MessageSquare className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                        <h4 className="text-slate-900 dark:text-white font-bold">Session Comments</h4>
                        <p className="text-slate-500 text-sm mb-4">Discuss this recording with other students who attended.</p>
                        <button className="px-6 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold shadow-sm">
                            Join Discussion
                        </button>
                    </div>
                )}
            </div>
          </div>
        </main>

        {/* 3. SIDEBAR: Session List */}
        <aside className="w-full lg:w-96 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col lg:h-[calc(100vh-64px)]">
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-tighter text-sm flex items-center gap-2">
                <MonitorPlay className="w-4 h-4 text-primary" />
                Live Playlist
            </h3>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                <Users className="w-3 h-3" /> 1.2k views
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {liveContent.sessions.map((session: any) => {
              const isActive = activeSession.id === session.id;
              
              return (
                <button
                  key={session.id}
                  onClick={() => setActiveSession(session)}
                  className={`w-full group text-left p-3 rounded-2xl transition-all duration-200 border ${
                    isActive
                      ? "bg-primary/5 border-primary/30 shadow-sm"
                      : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <div className="flex gap-4">
                    {/* Thumbnail/Icon Placeholder */}
                    <div className="relative w-20 h-14 rounded-lg bg-slate-200 dark:bg-slate-800 flex-shrink-0 overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <PlayCircle className={`w-6 h-6 ${isActive ? "text-primary" : "text-slate-400 group-hover:scale-110 transition"}`} />
                        </div>
                        {isActive && <div className="absolute inset-0 bg-primary/10 animate-pulse" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className={`text-xs font-bold leading-tight mb-1 line-clamp-2 ${isActive ? "text-primary" : "text-slate-700 dark:text-slate-200"}`}>
                        {session.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-semibold">
                        <Clock className="w-3 h-3" />
                        <span>{session.duration}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer of Sidebar */}
          <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
             <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Completed: 1/8</span>
                <span>Next up: Session 2</span>
             </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default LiveCourseClasses;