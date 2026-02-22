import React, { useState, useEffect } from 'react';
import { Loader2, Timer, Award, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { getQuizQuestions, submitQuizAnswers, LessonContent, QuizQuestion, QuizResult } from '../../api/contentService';

interface QuizViewerProps {
  lesson: LessonContent;
  onComplete?: () => void;
}

// 🛡️ SAFETY HELPER: Handles Arrays, Objects, and Strings
const parseOptions = (optionsRaw: any, questionId: number): any[] => {
  if (!optionsRaw) return [];
  
  // 1. If it is already an array
  if (Array.isArray(optionsRaw)) return optionsRaw;
  
  // 2. 🚀 THE FIX: If it is an object like { a: 'nothing', b: 'everything' }
  if (typeof optionsRaw === 'object' && optionsRaw !== null) {
    // Converts the object values into a clean array: ['nothing', 'everything', 'kola', 'nice']
    return Object.values(optionsRaw);
  }
  
  // 3. If it is a string
  if (typeof optionsRaw === 'string') {
    try {
      return JSON.parse(optionsRaw);
    } catch (e) {
      return optionsRaw.split(',').map(s => s.trim());
    }
  }
  
  return []; 
};

// Helper to fix broken image URLs (if backend sends '/media/...' instead of 'https://...')
const getFullImageUrl = (path: string) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  const baseUrl = import.meta.env.VITE_API_URL?.replace('/api/v1', '') || ''; 
  return `${baseUrl}${path}`;
};

const QuizViewer: React.FC<QuizViewerProps> = ({ lesson, onComplete }) => {
  const [viewState, setViewState] = useState<'INTRO' | 'PLAYING' | 'SUBMITTING' | 'RESULT'>(
    lesson.is_quiz_attemt ? 'RESULT' : 'INTRO'
  );

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [result, setResult] = useState<QuizResult | null>(lesson.result || null);
  
  const [timeLeft, setTimeLeft] = useState((lesson.quiz_duration || 30) * 60);

  useEffect(() => {
    let timer: any;
    if (viewState === 'PLAYING' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (viewState === 'PLAYING' && timeLeft <= 0) {
      handleSubmit(); 
    }
    return () => clearInterval(timer);
  }, [viewState, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleStart = async () => {
    setViewState('SUBMITTING'); 
    try {
      const qData = await getQuizQuestions(lesson.id);
      setQuestions(qData);
      setViewState('PLAYING');
    } catch (error) {
      alert("Failed to load questions. Please try again.");
      setViewState('INTRO');
    }
  };

  const handleOptionSelect = (questionId: number, optionValue: any, type: string | number) => {
    setAnswers((prev) => {
      const current = prev[questionId];
      // Check if type is 'MULTIPLE' or the number 2 (assuming 2 means multiple choice)
      const isMultiple = String(type).toUpperCase() === 'MULTIPLE' || type === 2;
      
      if (isMultiple) {
        const arr = Array.isArray(current) ? current : [];
        if (arr.includes(optionValue)) {
          return { ...prev, [questionId]: arr.filter(item => item !== optionValue) };
        } else {
          return { ...prev, [questionId]: [...arr, optionValue] };
        }
      }
      
      return { ...prev, [questionId]: optionValue };
    });
  };

  const handleSubmit = async () => {
    setViewState('SUBMITTING');
    try {
      const finalResult = await submitQuizAnswers(lesson.id, answers);
      setResult(finalResult);
      setViewState('RESULT');
      if (onComplete) onComplete();
    } catch (error) {
      alert("Failed to submit quiz. Please try again.");
      setViewState('PLAYING');
    }
  };

  if (viewState === 'INTRO') {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 text-center shadow-lg">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Award size={40} className="text-primary" />
        </div>
        <h2 className="text-3xl font-black dark:text-white tracking-tighter mb-2">{lesson.title}</h2>
        <p className="text-slate-500 mb-8">Test your knowledge on this module to proceed.</p>
        
        <div className="flex justify-center gap-8 mb-10">
          <div className="text-center">
             <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Duration</p>
             <p className="text-xl font-bold dark:text-white">{lesson.quiz_duration || 0} Mins</p>
          </div>
          <div className="w-px bg-slate-200 dark:bg-slate-800" />
          <div className="text-center">
             <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Questions</p>
             <p className="text-xl font-bold dark:text-white">{lesson.quiz_questions_count || 0}</p>
          </div>
          <div className="w-px bg-slate-200 dark:bg-slate-800" />
          <div className="text-center">
             <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Pass Mark</p>
             <p className="text-xl font-bold dark:text-white">{lesson.quiz_pass_percentage || 0}%</p>
          </div>
        </div>

        <button onClick={handleStart} className="bg-primary text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-primary/30 hover:scale-105 transition-transform">
          Start Attempt Now
        </button>
      </div>
    );
  }

  if (viewState === 'SUBMITTING') {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="animate-spin text-primary mb-4" size={40} />
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Processing Data...</p>
      </div>
    );
  }

  if (viewState === 'RESULT' && result) {
    const scorePercentage = result.total_score > 0 
      ? Math.round((result.earned_score / result.total_score) * 100) 
      : 0;
    
    return (
      <div className="max-w-2xl mx-auto p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 text-center shadow-lg">
        {result.passed ? (
           <CheckCircle2 size={64} className="text-emerald-500 mx-auto mb-6" />
        ) : (
           <XCircle size={64} className="text-rose-500 mx-auto mb-6" />
        )}
        
        <h2 className="text-3xl font-black dark:text-white tracking-tighter mb-2">
          {result.passed ? "Congratulations! You Passed." : "Attempt Failed"}
        </h2>
        
        <div className="relative w-40 h-40 mx-auto my-8 flex items-center justify-center rounded-full border-[8px] border-slate-50 dark:border-slate-800">
           <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90">
             <circle cx="72" cy="72" r="68" stroke="currentColor" strokeWidth="8" fill="transparent" 
               className={result.passed ? "text-emerald-500" : "text-rose-500"}
               strokeDasharray="427" strokeDashoffset={427 - (427 * scorePercentage) / 100}
               strokeLinecap="round"
             />
           </svg>
           <div className="text-center">
             <span className="text-4xl font-black dark:text-white">{scorePercentage}%</span>
             <p className="text-[10px] font-bold text-slate-400 uppercase">Score</p>
           </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl inline-flex gap-8 mb-8">
           <div>
             <p className="text-[10px] font-black text-slate-400 uppercase">Total Points</p>
             <p className="font-bold dark:text-white">{result.total_score}</p>
           </div>
           <div>
             <p className="text-[10px] font-black text-slate-400 uppercase">Earned Points</p>
             <p className="font-bold dark:text-white">{result.earned_score}</p>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-4 mb-8 flex justify-between items-center rounded-b-3xl shadow-sm">
        <h3 className="font-black dark:text-white truncate pr-4">{lesson.title}</h3>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm tracking-widest ${timeLeft < 60 ? 'bg-rose-100 text-rose-600 animate-pulse' : 'bg-slate-100 dark:bg-slate-800 dark:text-white'}`}>
          <Timer size={16} /> {formatTime(timeLeft)}
        </div>
      </div>

      <div className="space-y-8 px-4">
        {questions.map((q, index) => {
          // Fallback to catching number types
          const isMultiple = String(q.type).toUpperCase() === 'MULTIPLE' || q.type === 2;
          const safeOptions = parseOptions(q.options, q.id);

          return (
            <div key={q.id} className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                 <span className="text-xs font-black uppercase tracking-widest text-primary">Question {index + 1}</span>
                 <span className="text-[10px] font-black uppercase bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500">{q.point} Points</span>
              </div>
              
              <div 
                className="text-lg font-bold dark:text-white mb-2 prose prose-sm dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: q.question }} 
              />
              
              {/* 🚀 THE FIX: Render description as HTML too */}
              {q.description && (
                <div 
                  className="text-sm text-slate-500 mb-4 prose prose-sm dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: q.description }} 
                />
              )}
              
              {q.image && (
                <img 
                  src={getFullImageUrl(q.image)} 
                  alt="Question Context" 
                  className="rounded-xl w-full max-w-lg mb-6 border dark:border-slate-800" 
                  onError={(e) => (e.currentTarget.style.display = 'none')} 
                />
              )}

              <div className="space-y-3 mt-6">
                {safeOptions.length === 0 && (
                  <p className="text-xs font-bold text-rose-500">No options provided by backend.</p>
                )}

                {safeOptions.map((opt, i) => {
                  const optValue = typeof opt === 'object' && opt !== null ? (opt.text || opt.name || opt.id) : opt;
                  const optLabel = typeof opt === 'object' && opt !== null ? (opt.text || opt.name || JSON.stringify(opt)) : opt;
                  
                  const selectedAnswers = answers[q.id.toString()] || (isMultiple ? [] : '');
                  const isChecked = isMultiple 
                    ? (selectedAnswers as string[]).includes(optValue) 
                    : selectedAnswers === optValue;
                  
                  return (
                    <label key={i} className={`flex items-center p-4 rounded-2xl border-2 cursor-pointer transition-all ${isChecked ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800 hover:border-primary/30'}`}>
                      <input 
                        type={isMultiple ? "checkbox" : "radio"} 
                        name={`q-${q.id}`} 
                        checked={isChecked}
                        onChange={() => handleOptionSelect(q.id, optValue, q.type)}
                        className="w-5 h-5 accent-primary mr-4"
                      />
                      <span className="font-medium text-slate-900 dark:text-slate-200">{optLabel}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="px-4 mt-10">
         <button onClick={handleSubmit} className="w-full bg-primary text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl hover:bg-slate-900 transition-all flex items-center justify-center gap-3">
            Submit Assessment <ArrowRight size={18} />
         </button>
      </div>
    </div>
  );
};

export default QuizViewer;