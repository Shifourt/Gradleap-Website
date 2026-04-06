import React, { useState, useEffect } from 'react';
import { Loader2, Timer, Award, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { getQuizQuestions, submitQuizAnswers, LessonContent, QuizQuestion, QuizResult } from '../../api/contentService';
import { getMediaUrl } from '../../utils/mediaUrl';

interface QuizViewerProps {
  lesson: any; // Using any or a union type to support both LessonContent and LiveSessionDetails
  onComplete?: () => void;
  type?: 'lesson' | 'live';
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

// Removed custom getFullImageUrl helper in favor of centralized getMediaUrl

const QuizViewer: React.FC<QuizViewerProps> = ({ lesson, onComplete, type = 'lesson' }) => {
  const isLive = type === 'live';
  const [viewState, setViewState] = useState<'INTRO' | 'PLAYING' | 'SUBMITTING' | 'RESULT'>(
    lesson.is_quiz_attemt ? 'RESULT' : 'INTRO'
  );

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [result, setResult] = useState<QuizResult | null>(lesson.result || null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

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
      const qData = await getQuizQuestions(lesson.id, isLive);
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
      const finalResult = await submitQuizAnswers(lesson.id, answers, isLive);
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

  const currentQuestion = questions[currentQuestionIndex];
  if (!currentQuestion) return null;

  const isMultiple = String(currentQuestion.type).toUpperCase() === 'MULTIPLE' || currentQuestion.type === 2;
  const safeOptions = parseOptions(currentQuestion.options, currentQuestion.id);
  const selectedAnswers = answers[currentQuestion.id.toString()] || (isMultiple ? [] : '');
  const isAnswered = isMultiple ? (selectedAnswers as string[]).length > 0 : !!selectedAnswers;

  return (
    <div className="max-w-3xl mx-auto pb-10 md:pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* HEADER: TITLE & PROGRESS */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-3 md:p-4 mb-4 md:mb-8 flex flex-col gap-2 md:gap-3 rounded-b-2xl md:rounded-b-3xl shadow-sm">
        <div className="flex justify-between items-center text-[10px] md:text-xs font-black uppercase tracking-[0.1em] md:tracking-[0.2em] text-slate-400">
           <span className="text-primary font-black">Question {currentQuestionIndex + 1} of {questions.length}</span>
           <div className="flex items-center gap-1.5 md:gap-2 bg-slate-100 dark:bg-slate-800 px-2 md:px-3 py-1 md:py-1.5 rounded-lg">
             <Timer size={12} className={timeLeft < 60 ? 'text-rose-500' : 'text-slate-500'} />
             <span className={timeLeft < 60 ? 'text-xs text-rose-600 animate-pulse' : 'text-xs dark:text-white'}>{formatTime(timeLeft)}</span>
           </div>
        </div>
        <div className="w-full h-1 md:h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
           <div 
             className="h-full bg-primary transition-all duration-500 ease-out" 
             style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
           />
        </div>
      </div>

      {/* QUESTION CONTENT */}
      <div className="space-y-6 md:y-8 px-2 md:px-4 key={currentQuestion.id} animate-in fade-in slide-in-from-right-4 duration-500">
        <div className="bg-white dark:bg-slate-900 p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)]">
          <div className="flex justify-between items-start mb-4 md:mb-6">
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[8px] md:text-[9px] font-black uppercase tracking-widest rounded-full">
              {isMultiple ? 'Multiple Choice' : 'Single Choice'}
            </span>
            <span className="text-[8px] md:text-[9px] font-black uppercase text-slate-400">{currentQuestion.point} Points</span>
          </div>

          <div
            className="text-lg md:text-2xl font-black dark:text-white mb-3 md:mb-4 leading-tight tracking-tight prose prose-slate dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: currentQuestion.question }}
          />

          {currentQuestion.description && (
            <div
              className="text-[11px] md:text-sm text-slate-500 mb-4 md:mb-6 italic"
              dangerouslySetInnerHTML={{ __html: currentQuestion.description }}
            />
          )}

          {currentQuestion.image && (
            <div className="mb-6 md:mb-8 overflow-hidden rounded-2xl md:rounded-3xl border dark:border-slate-800">
              <img
                src={getMediaUrl(currentQuestion.image) || ''}
                alt="Context"
                className="w-full object-cover max-h-[200px] md:max-h-[300px]"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </div>
          )}

          {/* OPTIONS GRID */}
          <div className="grid grid-cols-1 gap-2.5 md:gap-3 mt-6 md:mt-8">
            {safeOptions.map((opt, i) => {
              const optValue = typeof opt === 'object' && opt !== null ? (opt.text || opt.name || opt.id) : opt;
              const optLabel = typeof opt === 'object' && opt !== null ? (opt.text || opt.name || JSON.stringify(opt)) : opt;

              const isChecked = isMultiple
                ? (selectedAnswers as string[]).includes(optValue)
                : selectedAnswers === optValue;

              return (
                <button
                  key={i}
                  onClick={() => handleOptionSelect(currentQuestion.id, optValue, currentQuestion.type)}
                  className={`flex items-center text-left p-4 md:p-5 rounded-xl md:rounded-2xl border-2 transition-all duration-200 group active:scale-[0.98]
                    ${isChecked 
                      ? 'border-primary bg-primary/5 ring-4 ring-primary/5' 
                      : 'border-slate-100 dark:border-slate-800 hover:border-primary/30 hover:bg-slate-50/50 dark:hover:bg-slate-800/50'
                    }`}
                >
                  <div className={`w-5 h-5 md:w-6 md:h-6 rounded-md md:rounded-lg flex items-center justify-center border-2 mr-3 md:mr-4 transition-colors
                    ${isChecked ? 'bg-primary border-primary text-white' : 'border-slate-200 dark:border-slate-700 text-transparent'}`}
                  >
                    <CheckCircle2 size={12} className={isChecked ? 'opacity-100' : 'opacity-0'} />
                  </div>
                  <span className={`text-sm md:text-base font-bold transition-colors ${isChecked ? 'text-primary' : 'text-slate-600 dark:text-slate-300'}`}>
                    {optLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* NAVIGATION FOOTER */}
        <div className="flex gap-3 md:gap-4 items-center justify-between pb-10">
          <button 
            disabled={currentQuestionIndex === 0}
            onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
            className="px-6 md:px-8 py-3.5 md:py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-200 transition-all"
          >
            Back
          </button>

          {currentQuestionIndex === questions.length - 1 ? (
             <button 
               onClick={handleSubmit} 
               disabled={!isAnswered}
               className="flex-1 max-w-[300px] bg-primary text-white py-3.5 md:py-4 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-3"
             >
               Finish <ArrowRight size={16} />
             </button>
          ) : (
            <button 
              onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
              disabled={!isAnswered}
              className="flex-1 max-w-[300px] bg-slate-900 dark:bg-white dark:text-slate-900 text-white py-3.5 md:py-4 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest hover:scale-105 active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-3"
            >
              Next <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizViewer;