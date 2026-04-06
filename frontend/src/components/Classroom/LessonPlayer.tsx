import React from "react";
import { Loader2, PlayCircle, Lock, FileText, Download } from "lucide-react";
import VideoPlayer from "../VideoPlayer";
import QuizViewer from "../Quiz/QuizViewer"; 
import { getMediaUrl } from "../../utils/mediaUrl";

interface LessonPlayerProps {
  loadingContent: boolean;
  lessonContent: any;
  onLessonComplete: () => void;
}

const LessonPlayer: React.FC<LessonPlayerProps> = ({ loadingContent, lessonContent, onLessonComplete }) => {
  return (
    <div className={`w-full relative z-20 flex items-center justify-center overflow-y-auto ${lessonContent?.lesson_type === 'QUIZ' ? 'bg-slate-50 dark:bg-slate-950 p-6' : 'bg-black shadow-2xl'}`}>
      {loadingContent ? (
        <div className="text-center">
          <Loader2 className="animate-spin text-primary mx-auto mb-4" size={32} />
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Decrypting stream...</p>
        </div>
      ) : lessonContent ? (
        <div className={`w-full flex flex-col relative z-30 ${lessonContent.lesson_type === 'QUIZ' ? 'h-full min-h-[500px]' : 'aspect-video max-h-[70vh]'}`}>
          {/* VIDEO LOGIC */}
          {lessonContent.lesson_type === 'VIDEO' && (
            <div className="w-full h-full">
              {lessonContent.video_url ? (
                <VideoPlayer videoUrl={getMediaUrl(lessonContent.video_url) || ''} />
              ) : (
                <div className="text-center p-8 h-full flex flex-col items-center justify-center">
                  <Lock size={32} className="text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 font-bold">Content Locked</p>
                </div>
              )}
            </div>
          )}

          {/* DOCUMENT LOGIC */}
          {lessonContent.lesson_type === 'DOCUMENT' && (
            <div className="text-center p-10 h-full flex flex-col items-center justify-center">
              <FileText size={64} className="text-slate-700 mx-auto mb-6" />
              <h2 className="text-2xl text-white font-bold mb-6">{lessonContent.title}</h2>
              {lessonContent.document_file && (
                <button 
                  onClick={async () => {
                    try {
                      const fileUrl = getMediaUrl(lessonContent.document_file) || '';
                      const response = await fetch(fileUrl);
                      const blob = await response.blob();
                      const url = window.URL.createObjectURL(blob);
                      const link = document.createElement('a');
                      link.href = url;
                      
                      const extension = lessonContent.document_file.split('.').pop();
                      const safeTitle = lessonContent.title.toLowerCase().replace(/[^a-z0-9]/g, '_');
                      link.setAttribute('download', `${safeTitle}.${extension}`);
                      
                      document.body.appendChild(link);
                      link.click();
                      link.parentNode?.removeChild(link);
                    } catch (error) {
                      console.error("Download failed", error);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all shadow-lg shadow-primary/20"
                >
                  <Download size={16} /> Download Material
                </button>
              )}
            </div>
          )}

          {/* 🚀 QUIZ LOGIC: NOW USING THE REAL COMPONENT */}
          {lessonContent.lesson_type === 'QUIZ' && (
             <div className="w-full max-w-4xl mx-auto h-full overflow-y-auto no-scrollbar pb-10">
               <QuizViewer 
                 lesson={lessonContent} 
                 onComplete={() => {
                   console.log("Quiz completed!");
                   onLessonComplete();
                 }} 
               />
             </div>
          )}
        </div>
      ) : (
        <div className="text-slate-600 flex flex-col items-center">
          <PlayCircle size={48} className="opacity-20 mb-2" />
          <span className="text-xs font-bold uppercase tracking-widest">Select a lesson to start</span>
        </div>
      )}
    </div>
  );
};

export default LessonPlayer;