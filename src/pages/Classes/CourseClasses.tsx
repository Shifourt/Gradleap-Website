import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  PlayCircle, CheckCircle, ChevronDown, ChevronUp, 
  FileText, MessageSquare, Info, Star, ArrowLeft,
  ChevronRight, Download, Award,
  Clock
} from "lucide-react";
import { MOCK_COURSE_CONTENT } from "../../utils/constants";
import VideoPlayer from "../../components/VideoPlayer";

const CourseClasses = () => {
  const { slug } = useParams<{ slug: string }>();
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedSections, setExpandedSections] = useState<number[]>([1]); // First section open by default

  const courseContent = slug ? MOCK_COURSE_CONTENT[slug] : null;

  // Initializing state with the first lesson safely
  const firstLesson = courseContent?.sections[0]?.lessons[0];
  const [activeLesson, setActiveLesson] = useState(firstLesson);

  if (!courseContent) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950">
        <h2 className="text-2xl font-bold mb-4">Course content not found</h2>
        <Link to="/courses" className="btn-primary px-6 py-2">Back to Dashboard</Link>
      </div>
    );
  }

  const toggleSection = (id: number) => {
    setExpandedSections(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col lg:flex-row">
      
      {/* 1. LEFT SIDE: Main Learning Area */}
      <div className="flex-1 flex flex-col overflow-y-auto h-screen border-r border-slate-200 dark:border-slate-800">
        
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
          <Link to="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline text-sm font-medium">Back to Dashboard</span>
          </Link>
          <h1 className="text-sm font-bold truncate max-w-xs sm:max-w-md">
            {courseContent.title}
          </h1>
          <div className="flex items-center gap-2">
             <span className="hidden sm:block text-xs font-bold text-slate-400">YOUR PROGRESS: 45%</span>
             <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[45%]" />
             </div>
          </div>
        </div>

        {/* Video Player (Cinema Mode) */}
        <div className="bg-black aspect-video w-full shadow-2xl">
          {activeLesson ? (
            <VideoPlayer videoUrl={activeLesson.videoUrl} />
          ) : (
            <div className="flex items-center justify-center h-full text-slate-500 flex-col gap-4">
              <PlayCircle className="w-16 h-16 opacity-20" />
              <p>Select a lesson to begin learning</p>
            </div>
          )}
        </div>

        {/* Content Below Video */}
        <div className="p-6 lg:p-10 max-w-5xl">
          <div className="mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
              {activeLesson?.title}
            </h2>
            <div className="flex items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {activeLesson?.duration}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full" />
                <span className="text-emerald-600 font-bold uppercase tracking-tight text-[10px]">Current Lesson</span>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="flex items-center gap-8 border-b border-slate-200 dark:border-slate-800 mb-8">
            {[
              { id: "overview", label: "Overview", icon: Info },
              { id: "resources", label: "Resources", icon: FileText },
              { id: "notes", label: "Notes", icon: MessageSquare }
            ].map((tab) => (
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

          {/* Tab Content */}
          <div className="prose prose-slate dark:prose-invert max-w-none">
            {activeTab === "overview" && (
              <div className="animate-in fade-in slide-in-from-bottom-2">
                <h3 className="text-lg font-bold mb-4">About this lesson</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  In this module, we dive deep into {activeLesson?.title}. This lesson covers 
                  core concepts required for production-level development. By the end, 
                  you'll be able to implement these patterns in your own projects.
                </p>
              </div>
            )}
            {activeTab === "resources" && (
              <div className="space-y-4 animate-in fade-in">
                 {[1, 2].map((i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                                <FileText className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900 dark:text-white">Resource_Guide_Part_{i}.pdf</p>
                                <p className="text-xs text-slate-500">2.4 MB • PDF File</p>
                            </div>
                        </div>
                        <button className="p-2 text-slate-400 hover:text-primary transition">
                            <Download className="w-5 h-5" />
                        </button>
                    </div>
                 ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. RIGHT SIDE: Course Sidebar (Playlist) */}
      <div className="w-full lg:w-96 flex flex-col h-screen bg-slate-50 dark:bg-slate-900/50">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="font-extrabold text-slate-900 dark:text-white">Course Content</h3>
            <p className="text-xs text-slate-500 mt-1">24 Lessons • 12h 45m Total</p>
        </div>

        <div className="flex-1 overflow-y-auto">
          {courseContent.sections.map((section: any) => {
            const isExpanded = expandedSections.includes(section.id);
            
            return (
              <div key={section.id} className="border-b border-slate-200 dark:border-slate-800">
                {/* Section Header */}
                <button 
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900/80 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >
                  <div className="text-left">
                    <p className="text-xs font-bold text-primary uppercase tracking-wider mb-0.5">Section {section.id}</p>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{section.title}</h4>
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>

                {/* Lessons List */}
                {isExpanded && (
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
                          <div className="mt-0.5">
                            {lesson.isCompleted ? (
                              <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                              </div>
                            ) : (
                              <PlayCircle className={`w-5 h-5 ${isActive ? "text-primary" : "text-slate-400 group-hover:text-slate-600"}`} />
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <h5 className={`text-xs font-bold leading-tight mb-1 ${isActive ? "text-primary" : "text-slate-700 dark:text-slate-300"}`}>
                              {lesson.title}
                            </h5>
                            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                                <Clock className="w-3 h-3" />
                                <span>{lesson.duration}</span>
                            </div>
                          </div>

                          {isActive && <ChevronRight className="w-4 h-4 text-primary" />}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        {/* Sidebar Footer */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center">
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-emerald-600/20">
                <Award className="w-4 h-4" />
                Claim Certificate
            </button>
        </div>
      </div>
    </div>
  );
};

export default CourseClasses;