
// Routes
export const ROUTES = {
  HOME: '/',
  JOBPLACEMENT: '/job-placements',
  LOGIN: '/login',
  REGISTER: '/register',
  VERIFYOTP: '/verify-otp',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  MYCOURSES: '/dashboard/courses',
  PROFILE: 'dashboard/profile',
  COURSES: '/shop?type=courses',
  EBOOKS: '/shop?type=books',
  SHOP: '/shop',
  EbookDetail: '/books/:slug',
  BUNDLE_DETAIL: '/bundles/:slug',
  MY_COURSES: '/dashboard/courses',
  EBooks: '/dashboard/e-books',
  CHECKOUT: '/checkout',
  
  // Instructor Specific
  TEACHING: '/dashboard/teaching',
  MY_BATCHES: '/dashboard/teaching/batches',
  STUDENT_ROSTER: '/dashboard/teaching/students',
  ONDEVELOPMENT: '/on-development',
  FAQ: "/faq",
  //Courses
  COURSE_DETAILS: (slug: string) => `/courses/recorded/${slug}`,
  LIVE_COURSE_DETAILS: (slug: string) => `/courses/live-courses/${slug}`,
  //My Course
  COURSE_VIDEOS: (slug: string) => `/dashboard/courses/${slug}`,
  LIVE_COURSE_VIDEOS: (slug: string) => `/dashboard/courses/${slug}`,

  // This tells React Router: "Anything after /services/ is a parameter"
  SERVICE_DYNAMIC: '/services/:slug',

  // === SPECIFIC SERVICE LINKS (Must match keys in SERVICES_DATA) ===
  SERVICES: "/services",
  // These are helpers to link to specific pages easily
  CV_SERVICE: "/services/cv",
  COVER_LETTER_SERVICE: "/services/cover-letter",
  SOP_SERVICE: "/services/sop",
  VIDEO_RESUME_SERVICE: "/services/video-resume",
  PORTFOLIO_SERVICE: "/services/portfolio",

  // Hardcoded specific pages (if these are custom pages, keep them as is)
  STUDY_ABROAD: '/services/study-abroad',
  RESEARCH: '/services/research',
  CONSULTANCY: '/services/consultancy',

  // Blog
  BLOG: '/blog',
  BLOG_DETAIL: '/blog/:slug',
  CORPORATE_TRAINING: '/services/corporate-training',
};
