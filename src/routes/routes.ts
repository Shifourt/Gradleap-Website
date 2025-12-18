
// API Configuration
export const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8000/api';

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  MYCOURSES: '/dashboard/courses',
  PROFILE: '/profile',
  LIVE_COURSES: '/courses/live',
  COURSES: '/courses/recorded',
  EBOOKS: '/ebooks',
  EbookDetail: '/ebooks/:slug',
  MY_COURSES: '/dashboard/courses',
  EBooks: '/dashboard/e-books',
  CHECKOUT: '/checkout/:type/:slug',
  //Courses
  COURSE_DETAILS: (slug: string) => `/courses/recorded/${slug}`,
  LIVE_COURSE_DETAILS: (slug: string) => `/courses/live-courses/${slug}`,
  //My Course
  COURSE_VIDEOS: (slug: string) => `/dashboard/courses/recorded/${slug}`,
  LIVE_COURSE_VIDEOS: (slug: string) => `/dashboard/courses/live-courses/${slug}`,
  // Services
  STUDY_ABROAD: '/services/study-abroad',
  RESEARCH: '/services/research',
  CONSULTANCY: '/services/consultancy',
  // Career Support
  CAREER_SUPPORT: '/career',
  CV_SERVICE: "/career-services/cv",
  COVER_LETTER_SERVICE: "/career-services/cover-letter",
  SOP_SERVICE: "/career-services/sop",
  VIDEO_RESUME_SERVICE: "/career-services/video-resume",
  PORTFOLIO_SERVICE: "/career-services/portfolio",
};
