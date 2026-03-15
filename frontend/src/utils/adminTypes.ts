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
    status: 'Open' | 'Resolved';
    priority: 'Low' | 'Medium' | 'High';
    createdAt: string;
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
    instructor: string;
    instructor_name?: string;
    thumbnail?: string | File;
    video_url?: string;
    short_description?: string;
    description?: string;
    is_featured: boolean;
    is_discounted: boolean;
    status: 'Published' | 'Draft';
    is_active?: boolean;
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
    courses: number;
    rating: number;
    status: 'Active' | 'On Leave' | 'Inactive';
}

export interface Order {
    id: string;
    student: string;
    item: string;
    amount: number;
    status: 'Completed' | 'Pending' | 'Failed';
    date: string;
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

export interface QuizAttempt {
    id: string;
    student: string;
    quiz: string;
    score: number;
    timeTaken: string;
    date: string;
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
    date: string;
    start_time: string;
    end_time: string;
    meeting_link?: string;
    recording_url?: string;
    description?: string;
    is_completed: boolean;
}

export interface Batch {
    id: string;
    course: string;
    name: string;
    slug?: string;
    start_date: string;
    end_date: string;
    enrollment_start_date: string;
    enrollment_end_date: string;
    sessions_count: number;
    capacity: number;
    price: number;
    status: 'ACTIVE' | 'UPCOMING' | 'COMPLETED';
    live_sessions?: LiveSession[];
}

export interface Enrollment {
    id: string;
    student: string;
    course: string;
    date: string;
    status: 'Active' | 'Completed';
}

export interface QuizQuestion {
    id: string;
    lesson: string;
    type: 'SINGLE' | 'MULTIPLE' | 'TRUE_FALSE';
    question: string;
    description?: string;
    image?: string | File;
    options: string[];
    correct_answers: string[];
    point: number;
    order: number;
}
