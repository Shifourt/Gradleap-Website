import api from './axios';
import { storage } from '../utils/storage';

// --- TYPES ---
export interface LessonContent {
  id: number;
  title: string;
  slug: string;
  lesson_type: 'VIDEO' | 'DOCUMENT' | 'QUIZ' | 'video' | 'document' | 'quiz';
  video_url?: string | null;
  video_duration?: string;
  document_file?: string | null;
  content?: string;
  order: number;
  is_locked?: boolean;
  is_completed?: boolean;
  quiz_duration?: number;
  quiz_pass_percentage?: number;
  quiz_questions_count?: number;
  is_quiz_attemt?: boolean;
  result?: QuizResult | null;
}

export interface QuizQuestion {
  id: number;
  type: 'SINGLE' | 'MULTIPLE' | 'TRUE_FALSE' | number;
  question: string;
  description: string;
  image: string | null;
  options: string[];
  point: number;
}

export interface QuizResult {
  id: number;
  total_score: number;
  earned_score: number;
  passed: boolean;
  attempt_answers?: any[];
}

export interface LiveSessionDetails {
  id: number;
  title: string;
  date: string;
  start_time: string;
  end_time: string;
  meeting_link?: string | null;
  recording_url?: string | null;
  document_file?: string | null;
  description?: string;
  is_completed: boolean;
  session_type: 'LIVE' | 'DOCUMENT' | 'QUIZ';
  quiz_duration?: number;
  quiz_pass_percentage?: number;
  quiz_questions_count?: number;
  is_quiz_attemt?: boolean;
  result?: QuizResult | null;
  order: number;
}

/**
 * 1. GET SECURE LESSON CONTENT
 */
export const getLessonDetails = async (lessonId: number | string): Promise<LessonContent> => {
  return await api.get(`/lessons/${lessonId}/`) as any;
};

/**
 * 2. GET LIVE SESSION JOIN LINK
 */
export const getLiveSessionDetails = async (sessionId: number | string): Promise<LiveSessionDetails> => {
  return await api.get(`/live-sessions/${sessionId}/`) as any;
};

/**
 * 3. GET BOOK READER CONFIG
 */
export const getBookReaderConfig = (enrollmentId: number | string) => {
  const token = storage.getToken();
  const baseURL = import.meta.env.VITE_API_URL;
  return {
    url: `${baseURL}/my-books/${enrollmentId}/read/`,
    httpHeaders: {
      'Authorization': `Token ${token}`,
    },
    withCredentials: true,
  };
};

/**
 * 4. DOWNLOAD BOOK
 */
export const downloadBookPdf = async (enrollmentId: number | string, title: string) => {
  const data = await api.get(`/my-books/${enrollmentId}/read/`, {
    responseType: 'blob',
  }) as any;
  
  const url = window.URL.createObjectURL(new Blob([data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${title || 'book'}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.parentNode?.removeChild(link);
  window.URL.revokeObjectURL(url);
  return true;
};

/**
 * 5. FETCH QUIZ QUESTIONS
 */
export const getQuizQuestions = async (id: number | string, isLive: boolean = false): Promise<QuizQuestion[]> => {
  const endpoint = isLive ? `/live-sessions/${id}/questions/` : `/lessons/${id}/questions/`;
  return await api.get(endpoint) as any;
};

/**
 * 6. SUBMIT QUIZ ANSWERS
 */
export const submitQuizAnswers = async (id: number | string, answers: Record<string, string | string[]>, isLive: boolean = false): Promise<QuizResult> => {
  const endpoint = isLive ? `/live-sessions/${id}/submit_quiz/` : `/lessons/${id}/submit_quiz/`;
  return await api.post(endpoint, { answers }) as any;
};

/**
 * 7. UPDATE LESSON PROGRESS
 */
export const updateLessonProgress = async (id: number | string, isCompleted: boolean = true, isLive: boolean = false) => {
  const payload: any = { is_completed: isCompleted };
  if (isLive) {
    payload.live_session_id = id;
  } else {
    payload.lesson_id = id;
  }
  return await api.post('/progress/update/', payload) as any;
};

/**
 * 8. DOWNLOAD CERTIFICATE
 */
export const downloadCertificate = async (courseId: number | string, courseSlug: string) => {
  const data = await api.get(`/courses/${courseId}/certificate/`, {
    responseType: 'blob',
  }) as any;
  
  const url = window.URL.createObjectURL(new Blob([data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `Certificate_${courseSlug}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.parentNode?.removeChild(link);
  window.URL.revokeObjectURL(url);
  return true;
};
