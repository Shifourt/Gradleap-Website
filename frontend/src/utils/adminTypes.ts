import { ReactNode } from 'react';

export interface StatCardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    color: 'blue' | 'rose' | 'indigo' | 'purple';
}

export interface Transaction {
    id: string;
    student: string;
    amount: number;
    status: 'Completed' | 'Failed' | 'Pending';
    date: string;
}

export interface SupportTicket {
    id: string;
    subject: string;
    category: string;
    category_name?: string;
    status: 'Open' | 'Resolved' | 'PENDING' | 'CLOSED';
    priority: 'Low' | 'Medium' | 'High' | 'URGENT';
    createdAt: string;
    messages?: TicketMessage[];
}

export interface Course {
    id: string;
    title: string;
    slug: string;
    course_type: 'RECORDED' | 'LIVE';
    category: string;
    category_name?: string;
    price: number;
    discounted_price?: number;
    instructors: string[]; // IDs
    instructor_name: string; // Comma-separated list of names
    instructors_data?: any[]; // Full instructor objects if needed
    thumbnail?: string | File;
    video_url?: string;
    short_description?: string;
    description?: string;
    is_featured: boolean;
    is_discounted: boolean;
    status: 'Published' | 'Draft';
    is_active?: boolean;

    // Installment Data
    allow_installments: boolean;
    installment_count: number;
    installment_duration_days: number;
    installment_total_price: number;
    discount_percentage?: number;
}

export interface Book {
    id: string;
    title: string;
    slug: string;
    category: string;
    category_name?: string;
    product_type: 'DIGITAL' | 'PHYSICAL';
    author: string;
    description: string;
    isbn?: string;
    released_date: string;
    pages: number;
    price: number;
    language: string;
    is_discounted: boolean;
    discounted_price?: number;
    discount_percentage?: number;
    is_featured: boolean;
    is_active: boolean;
    thumbnail?: string | File;
    cover_image?: string | File;
    preview_url?: string;
    ebook_file?: string | File;
    stock?: number;
    weight?: number;
}

export interface Student {
    id: string;
    name: string;
    email: string;
    joined: string;
    courses: number;
    status: 'Active' | 'Inactive';
}

export interface Instructor {
    id: string;
    name: string;
    email: string;
    phone?: string;
    designation: string;
    about?: string;
    bio?: string;
    photo?: string | File;
    linkedin_url?: string;
    is_active: boolean;
    courses: number;
    rating: number;
    order: number;
    status: 'Active' | 'On Leave' | 'Inactive';
}

export interface Order {
    id: string;
    student: string;
    item: string;
    amount: number;
    status: 'Completed' | 'Pending' | 'Failed';
    date: string;
    student_phone?: string;
}

export interface Consultation {
    id: string;
    student: string;
    topic: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    status: 'Scheduled' | 'Completed' | 'Cancelled' | 'NEW' | 'CONTACTED' | 'CLOSED';
}

export interface TicketMessage {
    id: string;
    sender_name: string;
    sender_role: 'STUDENT' | 'STAFF';
    message: string;
    attachment?: string;
    created_at: string;
}

export interface BlogCategory {
    id: string;
    name: string;
    slug: string;
    post_count?: number;
}

export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    category: number | string;
    category_name?: string;
    author_name: string;
    cover_image: string | null;
    excerpt: string;
    content: string;
    status: 'DRAFT' | 'PUBLISHED';
    is_featured: boolean;
    created_at: string;
    comments_count?: number;
}

export interface BlogComment {
    id: string;
    post: string;
    post_title?: string;
    author_name: string;
    content: string;
    is_approved: boolean;
    created_at: string;
}

export interface CourseCategory {
    id: string;
    name: string;
    slug: string;
    coursesCount: number;
}

export interface BookCategory {
    id: string;
    name: string;
    slug: string;
    booksCount: number;
}

export interface TicketCategory {
    id: string;
    name: string;
    slug: string;
    ticketsCount: number;
}

export interface QuizAttemptAnswer {
    id: string;
    question_text: string;
    options: string[];
    correct_answers: string[];
    user_answer: string[];
    is_correct: boolean;
    earned_points: number;
    question_type: 'SINGLE' | 'MULTIPLE' | 'TRUE_FALSE';
    explanation?: string;
}

export interface QuizAttempt {
    id: string;
    student: string;
    quiz: string;
    score: number;
    earned_score: number;
    total_score: number;
    timeTaken: string;
    date: string;
    passed: boolean;
    answers?: QuizAttemptAnswer[];
}

export interface Lesson {
    id: string;
    module: string;
    title: string;
    slug: string;
    order: number;
    lesson_type: 'VIDEO' | 'LIVE' | 'DOCUMENT' | 'QUIZ';
    video_url?: string;
    video_duration?: string;
    live_link?: string;
    document_file?: string | File;
    quiz_duration?: number;
    quiz_pass_percentage?: number;
    total_questions?: number;
    content?: string;
    is_preview: boolean;
}

export interface Module {
    id: string;
    course: string;
    title: string;
    description?: string;
    order: number;
    lessons: Lesson[];
}

export interface LiveSession {
    id: string;
    batch: string;
    title: string;
    session_type: 'LIVE' | 'DOCUMENT' | 'QUIZ';
    date: string;
    start_time: string;
    end_time: string;
    meeting_link?: string;
    recording_url?: string;
    document_file?: string | File;
    quiz?: string;
    quiz_details?: {
        id: string;
        title: string;
    };
    quiz_duration?: number;
    quiz_pass_percentage?: number;
    total_questions?: number;
    order: number;
    description?: string;
    is_completed: boolean;
}

export interface Batch {
    id: string;
    course: string;
    name: string; // Alias for batch_name, kept for backwards compatibility
    batch_name: string; // Primary field from backend
    slug?: string;
    start_date: string;
    end_date: string;
    enrollment_start_date: string;
    enrollment_end_date: string;
    sessions_count: number;
    capacity: number; // Alias for max_students
    max_students: number; // Primary field from backend
    price: number;
    discounted_price?: number;
    status: 'ACTIVE' | 'UPCOMING' | 'COMPLETED';
    live_sessions?: LiveSession[];
    instructors?: string[];
    instructor_names?: string;
    // Installment Data for Batches
    allow_installments: boolean;
    installment_count: number;
    installment_duration_days: number;
    installment_total_price: number;
    discount_percentage?: number;
}

export interface Bundle {
    id: string;
    title: string;
    slug: string;
    description: string;
    thumbnail: string | File | null;
    courses: Course[];
    books: Book[];
    discount_percentage: number;
    total_original_price: number;
    bundle_price: number;
    savings: number;
    is_active: boolean;
    created_at: string;
}

export interface Enrollment {
    id: string;
    user: number;
    student_name: string;
    student_email: string;
    course?: number;
    course_name?: string;
    batch?: number;
    batch_name?: string;
    book?: number;
    book_name?: string;
    bundle?: number;
    bundle_name?: string;
    date_enrolled: string;
    status: 'Active' | 'Completed';
    progress_percentage?: number;
    is_eligible_for_certificate?: boolean;
    is_access_locked?: boolean;
    is_manually_unrestricted?: boolean;
    is_manually_restricted?: boolean;
    student_phone?: string;
}

export interface QuizQuestion {
    id: string;
    lesson: string;
    live_session?: string;
    type: 'SINGLE' | 'MULTIPLE' | 'TRUE_FALSE';
    question: string;
    description?: string;
    image?: string | File;
    options: string[];
    correct_answers: string[];
    point: number;
    order: number;
}

export interface Coupon {
    id: string;
    code: string;
    discount_type: 'PERCENTAGE' | 'FIXED';
    discount_value: number;
    min_purchase: number;
    valid_from: string;
    valid_to: string;
    active: boolean;
    usage_limit?: number;
    usage_count: number;
    status: 'Active' | 'Inactive' | 'Upcoming' | 'Expired' | 'Limit Reached';
    courses: string[];
    books: string[];
    bundles: string[];
    courses_details?: { id: string; title: string }[];
    books_details?: { id: string; title: string }[];
    bundles_details?: { id: string; title: string }[];
    created_at: string;
}

export interface AdminInstallmentSchedule {
  id: number;
  student_name: string; // Backwards compatibility for UI
  enrollment_user_name?: string; // Backend source
  course_title: string; // Backwards compatibility
  enrollment_course_title?: string; // Backend source
  amount: number;
  due_date: string;
  status: 'PENDING' | 'PAID';
}

export interface ServiceRequest {
    id: string;
    service_type: 'cv' | 'cover-letter' | 'portfolio' | 'sop' | 'video-resume';
    name: string;
    email: string;
    status: 'NEW' | 'IN_PROGRESS' | 'COMPLETED';
    created_at: string;
}

export interface FreeResource {
    id: string;
    title: string;
    slug: string;
    description: string;
    thumbnail: string;
    pdf_file: string;
    download_count: number;
    is_active: boolean;
    created_at: string;
}
