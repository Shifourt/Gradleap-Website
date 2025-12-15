
// API Configuration
export const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8000/api';

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  LIVE_COURSES: '/courses/live',
  COURSES: '/courses/recorded',
  EBOOKS: '/ebooks',
  MY_COURSES: '/dashboard/courses',
  EBooks: '/dashboard/e-books',
  //Courses
  COURSE_DETAILS: (id: number) => `/courses/${id}`,
  LIVE_COURSE_DETAILS: (id: number) => `/live-courses/${id}`,
  // Services
  STUDY_ABROAD: '/services/study-abroad',
  RESEARCH: '/services/research',
  CONSULTANCY: '/services/consultancy',
  // Career Support
  CAREER_SUPPORT: '/career',
  CV: '/career/cv',
  COVER_LETTER: '/career/cover-letter',
  SOP: '/career/sop',
  VIDEO_RESUME: '/career/video-resume',
  PORTFOLIO: '/career/portfolio',
};

// Brand Colors (for JS usage if needed outside Tailwind)
export const BRAND_COLORS = {
  primary: '#119E71',
  secondary: '#0a7f5a',
};

// Mock Data for Demo Purposes courses (simulating DB)
export const MOCK_COURSES = [
  {
    id: 1,
    title: 'Advanced Django Rest Framework',
    instructor: 'Dr. Sarah Smith',
    price: 49.99,
    rating: 4.8,
    image: 'https://picsum.photos/400/250?random=1',
    category: 'Backend',
    duration: '12h 30m',
    isLive: false
  },
  {
    id: 2,
    title: 'React 18 & TypeScript Masterclass',
    instructor: 'John Doe',
    price: 59.99,
    rating: 4.9,
    image: 'https://picsum.photos/400/250?random=2',
    category: 'Frontend',
    duration: '18h 15m',
    isLive: false
  },
  {
    id: 3,
    title: 'Machine Learning with Python',
    instructor: 'Alex Chen',
    price: 89.99,
    rating: 4.7,
    image: 'https://picsum.photos/400/250?random=3',
    category: 'Data Science',
    duration: '24h 00m',
    isLive: true,
    startTime: '2023-11-20T10:00:00Z'
  }
];

// Mock Data for Demo Purposes Live courses (simulating DB)
export const MOCK_LIVE_CLASSES = [
  {
    id: 101,
    title: "React Hooks Deep Dive",
    instructor: "Sarah Jenkins",
    date: "2023-11-15",
    time: "10:00 AM",
    duration: "2h",
    enrolled: true,
    thumbnail: "https://picsum.photos/400/250?random=4",
    meetLink: "https://meet.google.com/abc-defg-hij"
  },
  {
    id: 102,
    title: "System Design Interview Prep",
    instructor: "Mark Cubano",
    date: "2023-11-18",
    time: "02:00 PM",
    duration: "1.5h",
    enrolled: false,
    thumbnail: "https://picsum.photos/400/250?random=5"
  }
];

// Mock Data for Demo Purposes e-books (simulating DB)
export const MOCK_EBOOKS = [
  {
    id: 1,
    title: 'Mastering React Patterns',
    author: 'John Doe',
    price: 19.99,
    rating: 4.7,
    image: 'https://picsum.photos/300/420?random=11',
    category: 'Frontend',
    pages: 320,
    format: 'PDF',
    published: '2024'
  },
  {
    id: 2,
    title: 'Django REST APIs in Practice',
    author: 'Dr. Sarah Smith',
    price: 24.99,
    rating: 4.8,
    image: 'https://picsum.photos/300/420?random=12',
    category: 'Backend',
    pages: 280,
    format: 'PDF + EPUB',
    published: '2023'
  },
  {
    id: 3,
    title: 'Applied Machine Learning with Python',
    author: 'Alex Chen',
    price: 29.99,
    rating: 4.6,
    image: 'https://picsum.photos/300/420?random=13',
    category: 'Data Science',
    pages: 410,
    format: 'PDF',
    published: '2024'
  }
];