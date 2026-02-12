import api from './axios';

// --- TYPES ---
export interface LessonContent {
  id: number;
  title: string;
  slug: string;
  // Backend often sends lowercase or mixed case, so we type loosely but expect specific strings
  lesson_type: 'VIDEO' | 'DOCUMENT' | 'QUIZ' | 'video' | 'document' | 'quiz';
  video_url?: string | null;
  video_duration?: string;
  document_file?: string | null;
  content?: string; // HTML Description
  order: number;
  is_locked?: boolean; // Future proofing for locking logic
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
// We use this to ensure the token is ALWAYS attached, preventing 403 errors.
const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token');
  if (!token) {
    console.warn("⚠️ No auth token found in localStorage. Request may fail.");
    return {};
  }
  return {
    'Authorization': `Token ${token}`,
  };
};

// --- API FUNCTIONS ---

/**
 * 1. GET SECURE LESSON CONTENT
 * Fetches video URLs or document links.
 * 🛡️ FIX: Manually attaches token to bypass 403 errors.
 */
export const getLessonDetails = async (lessonId: number | string): Promise<LessonContent> => {
  try {
    const response = await api.get(`/lessons/${lessonId}/`, {
      headers: getAuthHeaders(), // Force auth header
    });
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch lesson ${lessonId}:`, error);
    throw error;
  }
};

/**
 * 2. GET LIVE SESSION JOIN LINK
 * Fetches the Zoom/Meet link.
 */
export const getLiveSessionDetails = async (sessionId: number | string): Promise<LiveSessionDetails> => {
  try {
    const response = await api.get(`/live-sessions/${sessionId}/`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch session ${sessionId}:`, error);
    throw error;
  }
};

/**
 * 3. GET BOOK READER CONFIG (For Streaming)
 * 🚀 NEW: Use this for your PDFReader. It returns the config object directly.
 * This prevents you from downloading the whole file at once (saving RAM).
 */
export const getBookReaderConfig = (enrollmentId: number | string) => {
  const token = localStorage.getItem('auth_token');
  // We construct the URL manually because the PDF Reader needs a string, not an axios promise
  const baseURL = import.meta.env.VITE_API_URL || 'https://lms.foritbd.com/api/v1';
  
  return {
    url: `${baseURL}/my-books/${enrollmentId}/read/`,
    httpHeaders: {
      'Authorization': `Token ${token}`,
    },
    withCredentials: true,
  };
};

/**
 * 4. DOWNLOAD BOOK (Legacy / Offline Support)
 * Fetches the PDF as a Blob. Only use this for "Download" buttons, not for reading.
 * ⚠️ WARNING: Large files will consume memory.
 */
export const downloadBookPdf = async (enrollmentId: number | string, title: string) => {
  try {
    const response = await api.get(`/my-books/${enrollmentId}/read/`, {
      headers: getAuthHeaders(),
      responseType: 'blob', // Important for binary files
    });

    // Create a temporary link to trigger the browser download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${title || 'book'}.pdf`);
    document.body.appendChild(link);
    link.click();
    
    // Cleanup: Remove the link and revoke the object URL to free memory
    link.parentNode?.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error("Failed to download PDF", error);
    throw error;
  }
};