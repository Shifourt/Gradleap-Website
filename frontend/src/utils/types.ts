// types.ts

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

// --- API DATA TYPES ---

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
}

export interface Lesson {
  id: number;
  title: string;
  slug: string;
  lesson_type: 'VIDEO' | 'QUIZ' | 'TEXT' | 'LIVE' | 'DOCUMENT';
  is_preview: boolean;
  order: number;
}

export interface Module {
  id: number;
  title: string;
  order: number;
  description: string;
  lessons: Lesson[];
}

export interface LiveSession {
  id: number;
  title: string;
  session_type: 'LIVE' | 'DOCUMENT' | 'QUIZ';
  date: string;       // Format: "YYYY-MM-DD"
  start_time: string; // Format: "HH:MM:SS"
  end_time: string;   // Format: "HH:MM:SS"
  meeting_link?: string;
  recording_url?: string;
  document_file?: string;
  quiz_details?: {
    id: string;
    title: string;
    pass_percentage: number;
    questions_count: number;
  };
  is_completed: boolean;
}

export interface Batch {
  id: number;
  batch_name: string;
  slug: string;
  start_date: string;
  end_date: string;
  enrollment_start_date: string;
  enrollment_end_date: string;
  max_students: number;
  price: string;            // API sends decimal as string
  discounted_price: string; // API sends decimal as string
  is_discounted: boolean;
  live_sessions: LiveSession[];

  // Installment Data for Batches
  allow_installments: boolean;
  installment_count: number;
  installment_duration_days: number;
  installment_total_price: string;
}

export interface Course {
  id: number;
  title: string;
  slug: string;
  category: Category;
  instructor_name: string;
  instructors: any[]; // New ManyToMany field

  // Content
  description: string;       // HTML content
  short_description: string;

  // Media
  thumbnail: string;
  cover_image: string;
  video_preview_url?: string | null;

  // Metadata
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | string;
  course_type: 'LIVE' | 'RECORDED';
  language: string;

  // Pricing (API returns strings for decimals)
  price: string;
  discounted_price: string;
  is_discounted: boolean;
  discount_percentage: string;

  // Installment Data
  allow_installments: boolean;
  installment_count: number;
  installment_duration_days: number;
  installment_total_price: string;

  // Status
  is_active: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;

  // Conditional Data based on course_type
  modules?: Module[]; // Present if course_type is 'RECORDED'
  batches?: Batch[];  // Present if course_type is 'LIVE'
}

export interface InstallmentSchedule {
  id: number;
  amount: string;
  due_date: string;
  status: 'PENDING' | 'PAID';
  paid_at?: string;
  transaction_id?: string;
}

export interface Enrollment {
  id: number;
  user_id: number;
  course?: Course;
  batch?: Batch;
  book?: Book;
  enrolled_at: string;
  is_access_locked: boolean;
  installments?: InstallmentSchedule[];
}

export interface Book {
  id: number;
  title: string;
  slug: string;
  author: string;
  price: string;
  discounted_price: string;
  is_discounted: boolean;
  thumbnail: string;
  category?: Category;
  release_date?: string;
  pages?: number;
  isbn?: string;
  product_type?: 'PHYSICAL' | 'DIGITAL';
  is_featured?: boolean;
  featured?: boolean;
}

export interface FreeResource {
  id: number;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  pdf_file: string;
  download_count: number;
  is_active: boolean;
  created_at: string;
}

export interface Bundle {
  id: number;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  courses: Course[];
  books: Book[];
  discount_percentage: string;
  total_original_price: string;
  bundle_price: string;
  savings: string;
  is_active: boolean;
  created_at: string;
}

// Optional: If you still need a simplified prop type for Cards
export interface CourseCardProps {
  id: number;
  slug: string;
  title: string;
  instructor_name: string;
  thumbnail: string;
  price: string;
  discounted_price: string;
  category: string;
  course_type: 'LIVE' | 'RECORDED';
  is_discounted: boolean;
}

// --- BLOG SYSTEM TYPES ---

export interface Comment {
  id: number;
  author_name: string;
  content: string;
  created_at: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  category: string;
  author_name: string;
  cover_image: string;
  excerpt: string;
  content?: string;
  status: string;
  is_featured?: boolean;
  created_at: string;
  updated_at: string;
  comments?: Comment[];
}