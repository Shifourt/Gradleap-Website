
// Routes
export const ROUTES = {
  HOME: '/',
  JOBPLACEMENT: '/job-placements',
  LOGIN: '/login',
  REGISTER: '/register',
  VERIFYOTP: '/verify-otp',
  DASHBOARD: '/dashboard',
  MYCOURSES: '/dashboard/courses',
  PROFILE: 'dashboard/profile',
  COURSES: '/courses',
  EBOOKS: '/ebooks',
  EbookDetail: '/ebooks/:slug',
  MY_COURSES: '/dashboard/courses',
  EBooks: '/dashboard/e-books',
  CHECKOUT: '/checkout/:type/:slug',
  ONDEVELOPMENT: '/on-development',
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
