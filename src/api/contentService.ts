import api from './axios';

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
  const token = localStorage.getItem('auth_token');
  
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
  const token = localStorage.getItem('auth_token');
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