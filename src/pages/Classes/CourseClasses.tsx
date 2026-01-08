import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  PlayCircle, CheckCircle, ChevronDown, ChevronUp, 
  FileText, MessageSquare, Info, ArrowLeft,
  ChevronRight, Download, Award, Clock,
  Calendar, MonitorPlay, Users, Youtube,
  Share2
} from "lucide-react";
import { MOCK_COURSE_CONTENT } from "../../utils/constants";
import VideoPlayer from "../../components/VideoPlayer";

const CourseClasses = () => {
  const { slug } = useParams<{ slug: string }>();
  const courseContent = React.useMemo(() => {
    if (!slug) return null;
    return MOCK_COURSE_CONTENT[slug];
  }, [slug]);

  // State
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedSections, setExpandedSections] = useState<number[]>([1]);
  const [activeLesson, setActiveLesson] = useState<any>(null);

  // Set initial lesson when content loads
  useEffect(() => {
    if (courseContent?.sections?.[0]?.lessons?.[0]) {
      setActiveLesson(courseContent.sections[0].lessons[0]);
      // If live, set default tab to chat/info
      if (courseContent.isLive) setActiveTab("info");
    }
  }, [courseContent]);
  

  if (!courseContent) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-full mb-4">
            <Youtube className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold mb-4">Content not found</h2>
        <Link to="/dashboard" className="btn-primary px-6 py-2">Back to Dashboard</Link>
      </div>
    );
  }

  const toggleSection = (id: number) => {
    setExpandedSections(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const isLive = courseContent.isLive;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col lg:flex-row">
      
      {/* 1. LEFT SIDE: Main Learning Area */}
      <div className="flex-1 flex flex-col overflow-y-auto h-screen border-r border-slate-200 dark:border-slate-800">
        
        {/* Top Navigation Bar */}
        <div className={`flex items-center justify-between px-6 py-4 ${isLive ? 'bg-slate-950' : 'bg-slate-900'} text-white`}>
          <Link to={isLive ? "/courses/live" : "/dashboard"} className="flex items-center gap-2 text-slate-400 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline text-sm font-medium">Back</span>
          </Link>
          <h1 className="text-sm font-bold truncate px-4">
            {isLive && <span className="text-red-500 mr-2">● LIVE ARCHIVE:</span>}
            {courseContent.title}
          </h1>
          <div className="flex items-center gap-3">
             {isLive ? (
                <div className="flex items-center gap-1.5 px-3 py-1 bg-red-500/10 text-red-500 rounded-full text-[10px] font-black uppercase border border-red-500/20">
                    Recorded
                </div>
             ) : (
                <div className="hidden sm:flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Progress</span>
                    <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[45%]" />
                    </div>
                </div>
             )}
          </div>
        </div>

        {/* Video Player */}
        <div className="bg-black aspect-video w-full shadow-2xl">
          {activeLesson ? (
            <VideoPlayer videoUrl={activeLesson.videoUrl} />
          ) : (
            <div className="flex items-center justify-center h-full text-slate-500 flex-col gap-4">
              <PlayCircle className="w-16 h-16 opacity-20" />
              <p>Select a {isLive ? 'session' : 'lesson'} to begin</p>
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="p-6 lg:p-10 max-w-5xl">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
                {isLive && <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-black uppercase rounded">Session {activeLesson?.id}</span>}
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {activeLesson?.title}
                </h2>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {activeLesson?.duration}</span>
                {activeLesson?.recordedAt && (
                    <>
                        <span className="w-1 h-1 bg-slate-300 rounded-full" />
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {activeLesson.recordedAt}</span>
                    </>
                )}
            </div>
          </div>

          {/* Dynamic Tabs based on isLive */}
          <div className="flex items-center gap-8 border-b border-slate-200 dark:border-slate-800 mb-8">
            {(isLive 
                ? [{ id: "info", label: "Session Info", icon: Info }, { id: "chat", label: "Community", icon: MessageSquare }]
                : [{ id: "overview", label: "Overview", icon: Info }, { id: "resources", label: "Resources", icon: FileText }, { id: "notes", label: "Notes", icon: MessageSquare }]
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-4 text-sm font-bold transition-all relative ${
                  activeTab === tab.id ? "text-primary" : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div className="prose prose-slate dark:prose-invert max-w-none">
            {(activeTab === "overview" || activeTab === "info") && (
              <div className="animate-in fade-in slide-in-from-bottom-2">
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isLive 
                    ? `This live session was recorded on ${activeLesson?.recordedAt}. It covers practical implementation and community Q&A regarding ${activeLesson?.title}.`
                    : `In this module, we dive deep into ${activeLesson?.title}. This lesson covers core concepts required for production-level development.`}
                </p>
              </div>
            )}
            {activeTab === "chat" && (
                <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 text-center border border-dashed border-slate-200 dark:border-slate-800">
                    <MessageSquare className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500 text-sm">Join the discussion for this recorded session.</p>
                </div>
            )}
            {activeTab === "resources" && (
              <div className="space-y-4">
                 <p className="text-sm text-slate-500">Download materials for this lesson:</p>
                 <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-blue-500" />
                        <span className="text-sm font-bold">Lesson_Source_Code.zip</span>
                    </div>
                    <Download className="w-5 h-5 text-slate-400 cursor-pointer hover:text-primary" />
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. RIGHT SIDE: Course Sidebar */}
      <div className="w-full lg:w-96 flex flex-col h-screen bg-slate-50 dark:bg-slate-900/50">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                {isLive ? <MonitorPlay className="w-4 h-4 text-primary" /> : null}
                {isLive ? "Live Playlist" : "Course Content"}
            </h3>
            <div className="flex items-center justify-between mt-1">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                    {courseContent.sections.reduce((acc: number, s: any) => acc + s.lessons.length, 0)} {isLive ? 'Sessions' : 'Lessons'}
                </p>
                {isLive && <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold"><Users className="w-3 h-3" /> 1.2k attended</div>}
            </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {courseContent.sections.map((section: any) => {
            const isExpanded = expandedSections.includes(section.id);
            // Hide section header if it's a live course and only has one section
            const showHeader = !isLive || courseContent.sections.length > 1;
            
            return (
              <div key={section.id} className="border-b border-slate-200 dark:border-slate-800">
                {showHeader && (
                    <button 
                        onClick={() => toggleSection(section.id)}
                        className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900/80 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                    >
                        <div className="text-left">
                            <p className="text-[10px] font-black text-primary uppercase mb-0.5">Section {section.id}</p>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{section.title}</h4>
                        </div>
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </button>
                )}

                {(isExpanded || !showHeader) && (
                  <div className="bg-white dark:bg-slate-900/30">
                    {section.lessons.map((lesson: any) => {
                      const isActive = activeLesson?.id === lesson.id;

                      return (
                        <div
                          key={lesson.id}
                          onClick={() => setActiveLesson(lesson)}
                          className={`group flex items-start gap-4 px-4 py-4 cursor-pointer transition-all border-l-4 ${
                            isActive 
                              ? "bg-primary/5 border-primary" 
                              : "border-transparent hover:bg-slate-100 dark:hover:bg-slate-800"
                          }`}
                        >
                          {isLive ? (
                            <div className="relative w-16 h-10 rounded bg-slate-200 dark:bg-slate-800 flex-shrink-0 overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <PlayCircle className={`w-5 h-5 ${isActive ? "text-primary" : "text-slate-400"}`} />
                                </div>
                            </div>
                          ) : (
                            <div className="mt-0.5">
                                {lesson.isCompleted ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : <PlayCircle className={`w-5 h-5 ${isActive ? "text-primary" : "text-slate-400"}`} />}
                            </div>
                          )}

                          <div className="flex-1 min-w-0">
                            <h5 className={`text-xs font-bold leading-tight mb-1 ${isActive ? "text-primary" : "text-slate-700 dark:text-slate-300"}`}>
                              {lesson.title}
                            </h5>
                            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                                <Clock className="w-3 h-3" />
                                <span>{lesson.duration}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        {/* Footer */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <button className={`w-full flex items-center justify-center gap-2 py-3 ${isLive ? 'bg-slate-900 dark:bg-slate-800' : 'bg-emerald-600'} text-white text-xs font-bold rounded-xl transition`}>
                {isLive ? <Share2 className="w-4 h-4" /> : <Award className="w-4 h-4" />}
                {isLive ? "Claim Certificate" : "Claim Certificate"}
            </button>
        </div>
      </div>
    </div>
  );
};

export default CourseClasses;