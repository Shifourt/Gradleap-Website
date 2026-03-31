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
  // 🚀 NEW QUIZ FIELDS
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
  attempt_answers?: any[]; // Detailed breakdown on submission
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

// --- HELPER: GET HEADERS ---
const getAuthHeaders = () => {
  const token = storage.getToken();

  // 🔍 DEBUG: Check if token exists
  if (!token) {
    console.warn("⚠️ [ContentService] No auth token found! This request will likely fail (403).");
    return {};
  } else {
    // console.log("🔐 [ContentService] Token found, attaching to request...");
  }

  return {
    'Authorization': `Token ${token}`,
  };
};

// --- API FUNCTIONS ---

/**
 * 1. GET SECURE LESSON CONTENT
 */
export const getLessonDetails = async (lessonId: number | string): Promise<LessonContent> => {
  console.log(`🔄 [ContentService] Requesting Lesson ID: ${lessonId}`);

  try {
    const response = await api.get(`/lessons/${lessonId}/`, {
      headers: getAuthHeaders(),
    });

    // 🔍 X-RAY LOGS: This reveals exactly what the server gave us
    console.group(`✅ [ContentService] Lesson ${lessonId} Loaded`);
    console.log("Title:", response.data.title);
    console.log("Type:", response.data.lesson_type);
    console.log("Video URL:", response.data.video_url || "❌ NULL/UNDEFINED");
    console.log("Full Object:", response.data);
    console.groupEnd();

    return response.data;
  } catch (error: any) {
    console.error(`❌ [ContentService] Failed to fetch lesson ${lessonId}`, error);

    if (error.response?.status === 403) {
      console.warn("🔒 PERMISSION DENIED: You are likely not enrolled in the course that contains this lesson.");
    }

    throw error;
  }
};

/**
 * 2. GET LIVE SESSION JOIN LINK
 */
export const getLiveSessionDetails = async (sessionId: number | string): Promise<LiveSessionDetails> => {
  console.log(`🔄 [ContentService] Requesting Live Session ID: ${sessionId}`);

  try {
    const response = await api.get(`/live-sessions/${sessionId}/`, {
      headers: getAuthHeaders(),
    });

    console.log("✅ [ContentService] Live Session Data:", response.data);
    return response.data;
  } catch (error) {
    console.error(`❌ [ContentService] Failed to fetch session ${sessionId}`, error);
    throw error;
  }
};

/**
 * 3. GET BOOK READER CONFIG
 */
export const getBookReaderConfig = (enrollmentId: number | string) => {
  const token = storage.getToken();
  const baseURL = import.meta.env.VITE_API_URL;

  console.log(`📖 [ContentService] Generating Book Config for Enrollment: ${enrollmentId}`);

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
  console.log(`⬇️ [ContentService] Starting Download for: ${title}`);

  try {
    const response = await api.get(`/my-books/${enrollmentId}/read/`, {
      headers: getAuthHeaders(),
      responseType: 'blob',
    });

    console.log("✅ [ContentService] Blob received, size:", response.data.size);

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${title || 'book'}.pdf`);
    document.body.appendChild(link);
    link.click();

    link.parentNode?.removeChild(link);
    window.URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error("❌ [ContentService] Download Failed", error);
    throw error;
  }
};

/**
 * 5. FETCH QUIZ QUESTIONS
 */
export const getQuizQuestions = async (lessonId: number | string): Promise<QuizQuestion[]> => {
  console.log(`🧠 [ContentService] Fetching Questions for Quiz: ${lessonId}`);
  try {
    const response = await api.get(`/lessons/${lessonId}/questions/`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(`❌ [ContentService] Failed to fetch questions`, error);
    throw error;
  }
};

/**
 * 6. SUBMIT QUIZ ANSWERS
 */
export const submitQuizAnswers = async (lessonId: number | string, answers: Record<string, string | string[]>): Promise<QuizResult> => {
  console.log(`📤 [ContentService] Submitting Quiz: ${lessonId}`);
  try {
    const payload = { answers };
    const response = await api.post(`/lessons/${lessonId}/submit_quiz/`, payload, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(`❌ [ContentService] Failed to submit quiz`, error);
    throw error;
  }
};

/**
 * 7. UPDATE LESSON PROGRESS
 */
export const updateLessonProgress = async (lessonId: number | string, isCompleted: boolean = true) => {
  console.log(`🆙 [ContentService] Updating Progress for Lesson: ${lessonId} -> ${isCompleted}`);
  try {
    const response = await api.post('/progress/update/', {
      lesson_id: lessonId,
      is_completed: isCompleted
    }, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(`❌ [ContentService] Failed to update progress`, error);
    throw error;
  }
};

/**
 * 8. DOWNLOAD CERTIFICATE
 */
export const downloadCertificate = async (courseId: number | string, courseSlug: string) => {
  console.log(`🎓 [ContentService] Downloading Certificate for Course ID: ${courseId}`);
  try {
    const response = await api.get(`/courses/${courseId}/certificate/`, {
      headers: getAuthHeaders(),
      responseType: 'blob',
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Certificate_${courseSlug}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentNode?.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error(`❌ [ContentService] Failed to download certificate`, error);
    throw error;
  }
};