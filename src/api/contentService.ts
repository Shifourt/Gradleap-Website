import api from './axios';

// --- TYPES ---
export interface LessonContent {
  id: number;
  title: string;
  slug: string;
  lesson_type: 'VIDEO' | 'DOCUMENT' | 'QUIZ';
  video_url?: string;
  video_duration?: string;
  document_file?: string;
  content?: string;
  order: number;
}

export interface LiveSessionDetails {
  id: number;
  title: string;
  date: string;
  start_time: string;
  end_time: string;
  meeting_link?: string;
  recording_url?: string;
  description?: string;
  is_completed: boolean;
}

// --- API FUNCTIONS ---

/**
 * 1. GET SECURE LESSON CONTENT
 * Fetches video URLs or document links. Only works if enrolled.
 */
export const getLessonDetails = async (lessonId: number | string): Promise<LessonContent> => {
  const response = await api.get(`/lessons/${lessonId}/`);
  return response.data;
};

/**
 * 2. GET LIVE SESSION JOIN LINK
 * Fetches the Zoom/Meet link. Only works if enrolled in the batch.
 */
export const getLiveSessionDetails = async (sessionId: number | string): Promise<LiveSessionDetails> => {
  const response = await api.get(`/live-sessions/${sessionId}/`);
  return response.data;
};

/**
 * 3. READ BOOK (Secure PDF Stream)
 * Fetches the PDF as a 'Blob' (Binary Large Object) using auth headers,
 * then converts it to a temporary local URL (blob:http://...) that 
 * can be displayed in an iframe or PDF viewer.
 */
export const fetchBookPdfUrl = async (enrollmentId: number | string): Promise<string> => {
  try {
    const response = await api.get(`/my-books/${enrollmentId}/read/`, {
      responseType: 'blob', // IMPORTANT: Tells axios to expect a binary file, not JSON
    });

    // Create a local URL for the downloaded binary data
    const pdfBlob = new Blob([response.data], { type: 'application/pdf' });
    const pdfUrl = window.URL.createObjectURL(pdfBlob);
    
    return pdfUrl;
  } catch (error) {
    console.error("Failed to load PDF stream", error);
    throw error;
  }
};