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
  description?: string;
  is_completed: boolean;
}

/**
 * 1. GET SECURE LESSON CONTENT
 */
export const getLessonDetails = async (lessonId: number | string): Promise<LessonContent> => {
  try {
    const data = await api.get(`/lessons/${lessonId}/`);
    return data as any;
  } catch (error) {
    throw error;
  }
};

/**
 * 2. GET LIVE SESSION JOIN LINK
 */
export const getLiveSessionDetails = async (sessionId: number | string): Promise<LiveSessionDetails> => {
  try {
    const data = await api.get(`/live-sessions/${sessionId}/`);
    return data as any;
  } catch (error) {
    throw error;
  }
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
  try {
    const response = await api.get(`/my-books/${enrollmentId}/read/`, {
      responseType: 'blob',
    });
    const data = response as any;
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${title || 'book'}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentNode?.removeChild(link);
    window.URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    throw error;
  }
};

/**
 * 5. FETCH QUIZ QUESTIONS
 */
export const getQuizQuestions = async (lessonId: number | string): Promise<QuizQuestion[]> => {
  try {
    const data = await api.get(`/lessons/${lessonId}/questions/`);
    return data as any;
  } catch (error) {
    throw error;
  }
};

/**
 * 6. SUBMIT QUIZ ANSWERS
 */
export const submitQuizAnswers = async (lessonId: number | string, answers: Record<string, string | string[]>): Promise<QuizResult> => {
  try {
    const payload = { answers };
    const data = await api.post(`/lessons/${lessonId}/submit_quiz/`, payload);
    return data as any;
  } catch (error) {
    throw error;
  }
};

/**
 * 7. UPDATE LESSON PROGRESS
 */
export const updateLessonProgress = async (lessonId: number | string, isCompleted: boolean = true) => {
  try {
    const data = await api.post('/progress/update/', {
      lesson_id: lessonId,
      is_completed: isCompleted
    });
    return data as any;
  } catch (error) {
    throw error;
  }
};

/**
 * 8. DOWNLOAD CERTIFICATE
 */
export const downloadCertificate = async (courseId: number | string, courseSlug: string) => {
  try {
    const response = await api.get(`/courses/${courseId}/certificate/`, {
      responseType: 'blob',
    });
    const data = response as any;
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Certificate_${courseSlug}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentNode?.removeChild(link);
    window.URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    throw error;
  }
};
