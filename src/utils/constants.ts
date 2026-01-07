import { Course } from "./types";

// API Configuration
export const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8000/api';

export const ROUTES = {};

// Brand Colors (for JS usage if needed outside Tailwind)
export const BRAND_COLORS = {
  primary: '#119E71',
  secondary: '#0a7f5a',
};

// Mock Data for Demo Purposes courses (simulating DB)
// constants.ts

export const MOCK_COURSES = [
  // ================= RECORDED COURSES =================
  {
    id: 1,
    slug: 'advanced-django-rest-framework',
    title: 'Advanced Django Rest Framework',
    instructor: 'Dr. Sarah Smith',
    price: 49.99,
    rating: 4.8,
    image: 'https://picsum.photos/800/450?random=1',
    category: 'Backend',
    duration: '12h 30m',
    level: 'Advanced',
    language: 'English',
    enrolled: false,
    isLive: false,
    description:
      'Master Django REST Framework by building scalable, secure, and production-ready APIs.',
    whatYouWillLearn: [
      'Advanced serializers & views',
      'JWT authentication',
      'API security best practices',
      'Pagination & filtering',
      'Deployment strategies'
    ],
    curriculum: [
      { title: 'Introduction & Setup', lessons: 6 },
      { title: 'Advanced Serializers', lessons: 8 },
      { title: 'Authentication & Permissions', lessons: 10 },
      { title: 'Optimization & Deployment', lessons: 7 }
    ],
    lastUpdated: 'February 2025'
  },

  {
    id: 2,
    slug: 'react-18-typescript-masterclass',
    title: 'React 18 & TypeScript Masterclass',
    instructor: 'John Doe',
    price: 59.99,
    rating: 4.9,
    image: 'https://picsum.photos/800/450?random=2',
    category: 'Frontend',
    duration: '18h 15m',
    level: 'Intermediate',
    language: 'English',
    enrolled: true,
    isLive: false,
    description:
      'Build modern, scalable React applications using React 18 and TypeScript.',
    whatYouWillLearn: [
      'React hooks & patterns',
      'Type-safe components',
      'Performance optimization',
      'Project structuring'
    ],
    curriculum: [
      { title: 'React Fundamentals', lessons: 12 },
      { title: 'TypeScript Deep Dive', lessons: 9 },
      { title: 'Advanced Patterns', lessons: 8 }
    ],
    lastUpdated: 'January 2025'
  },

  // ================= LIVE COURSES =================
  {
    id: 3,
    slug: 'machine-learning-with-python-live',
    title: 'Machine Learning with Python',
    instructor: 'Alex Chen',
    price: 89.99,
    rating: 4.7,
    image: 'https://picsum.photos/800/450?random=3',
    category: 'Data Science',
    duration: '24h 00m',
    level: 'Beginner → Advanced',
    language: 'English',
    enrolled: true,
    isLive: true,
    startTime: '2025-03-20T10:00:00Z',
    meetLink: 'https://meet.google.com/abc-defg-hij',
    description:
      'Live instructor-led course covering machine learning concepts with hands-on projects.',
    whatYouWillLearn: [
      'Supervised & unsupervised learning',
      'Model evaluation',
      'Real-world datasets',
      'End-to-end ML workflows'
    ],
    curriculum: [
      { title: 'ML Fundamentals', lessons: 6 },
      { title: 'Regression & Classification', lessons: 10 },
      { title: 'Projects & Case Studies', lessons: 8 }
    ],
    lastUpdated: 'March 2025'
  }
];

export const MOCK_COURSE_CONTENT: Record<string, any> = {
  // --- RECORDED COURSE ---
  "advanced-django-rest-framework": {
    courseSlug: "advanced-django-rest-framework",
    isLive: false,
    sections: [
      {
        id: 1,
        title: "Introduction & Setup",
        order: 1,
        lessons: [
          {
            id: 1,
            title: "Welcome to the Course",
            videoUrl: "https://www.youtube.com/watch?v=_ydmP4Jalao",
            duration: "06:30",
            isPreview: true,
            isCompleted: false,
            order: 1,
          },
          {
            id: 2,
            title: "Environment Setup",
            videoUrl: "https://www.youtube.com/watch?v=8UTR7QJ8pXU",
            duration: "12:10",
            isPreview: false,
            isCompleted: false,
            order: 2,
          },
        ],
      },
    ],
  },

  // --- LIVE COURSE 1 (Converted to Section/Lesson format) ---
  "react-hooks-deep-dive": {
    courseSlug: "react-hooks-deep-dive",
    isLive: true,
    sections: [
      {
        id: 1,
        title: "Live Recorded Sessions",
        order: 1,
        lessons: [
          {
            id: 1,
            title: "Session 1: Introduction to Hooks",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            duration: "1h 10m",
            recordedAt: "2023-11-15", // Metadata for live sessions
            order: 1,
          },
          {
            id: 2,
            title: "Session 2: useEffect Deep Dive",
            videoUrl: "https://www.youtube.com/watch?v=9bZkp7q19f0",
            duration: "50m",
            recordedAt: "2023-11-16",
            order: 2,
          },
        ],
      },
    ],
  },

  // --- LIVE COURSE 2 ---
  "system-design-interview-prep": {
    courseSlug: "system-design-interview-prep",
    isLive: true,
    sections: [
      {
        id: 1,
        title: "Live Recorded Sessions",
        order: 1,
        lessons: [
          {
            id: 1,
            title: "Session 1: System Design Basics",
            videoUrl: "https://www.youtube.com/watch?v=3tmd-ClpJxA",
            duration: "1h 30m",
            recordedAt: "2023-11-18",
            order: 1,
          },
        ],
      },
    ],
  },
};
// Mock Data for Demo Purposes e-books (simulating DB)
export const MOCK_EBOOKS = [
  {
    id: 1,
    slug: 'mastering-react-patterns',
    title: 'Mastering React Patterns',
    author: 'John Doe',
    price: 19.99,
    rating: 4.7,
    image: 'https://picsum.photos/300/420?random=11',
    previewImages: [
      'https://picsum.photos/800/500?random=111',
      'https://picsum.photos/800/500?random=112'
    ],
    category: 'Frontend',
    pages: 320,
    format: 'PDF',
    language: 'English',
    published: '2024',
    lastUpdated: 'March 2025',
    isbn: '978-1-23456-789-0',
    description:
      'A practical, pattern-driven guide to building scalable and maintainable React applications using modern best practices.',
    highlights: [
      'Modern React patterns & architecture',
      'Reusable component strategies',
      'Performance optimization techniques',
      'Real-world examples'
    ]
  },
  {
    id: 2,
    slug: 'django-rest-apis-in-practice',
    title: 'Django REST APIs in Practice',
    author: 'Dr. Sarah Smith',
    price: 24.99,
    rating: 4.8,
    image: 'https://picsum.photos/300/420?random=12',
    previewImages: [
      'https://picsum.photos/800/500?random=121',
      'https://picsum.photos/800/500?random=122'
    ],
    category: 'Backend',
    pages: 280,
    format: 'PDF + EPUB',
    language: 'English',
    published: '2023',
    lastUpdated: 'January 2025',
    isbn: '978-1-98765-432-1',
    description:
      'Learn how to design, build, and secure production-grade REST APIs using Django REST Framework.',
    highlights: [
      'JWT & authentication',
      'Best API design practices',
      'Pagination & filtering',
      'Deployment tips'
    ]
  },
  {
    id: 3,
    slug: 'applied-machine-learning-python',
    title: 'Applied Machine Learning with Python',
    author: 'Alex Chen',
    price: 29.99,
    rating: 4.6,
    image: 'https://picsum.photos/300/420?random=13',
    previewImages: [
      'https://picsum.photos/800/500?random=131',
      'https://picsum.photos/800/500?random=132'
    ],
    category: 'Data Science',
    pages: 410,
    format: 'PDF',
    language: 'English',
    published: '2024',
    lastUpdated: 'February 2025',
    isbn: '978-0-11223-445-6',
    description:
      'A hands-on guide to machine learning concepts with Python, focusing on real-world datasets and applications.',
    highlights: [
      'Supervised & unsupervised learning',
      'Scikit-learn & pandas',
      'Model evaluation techniques',
      'Case studies'
    ]
  }
];

export const JobPlacementcategories = [
  "All",
  "Web & App Development",
  "Product Management",
  "Business & Marketing",
  "Data Engineering"
];

export const students = [
  {
    id: 1,
    name: "Mainur Rahaman",
    course: "Full Stack Web Development",
    batch: "Batch 8",
    role: "Intern Laravel Dev",
    company: "Lilium Infotech",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    companyLogo: "https://ui-avatars.com/api/?name=L+I&background=fff&color=000",
    category: "Web & App Development"
  },
  {
    id: 2,
    name: "Muntasim Nafis",
    course: "UI/UX Design Career Track",
    batch: "Batch 44",
    role: "UI/UX Designer",
    company: "Spark Tech Agency",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    companyLogo: "https://ui-avatars.com/api/?name=S+T&background=fff&color=000",
    category: "Product Management"
  },
  {
    id: 3,
    name: "Md Fazlul Karim",
    course: "UI/UX Design Career Track",
    batch: "Batch 43",
    role: "UI/UX Designer",
    company: "Join Venture AI",
    image: "https://i.pravatar.cc/150?u=a04258114e29026302d",
    companyLogo: "https://ui-avatars.com/api/?name=J+V&background=fff&color=000",
    category: "Product Management"
  },
  {
    id: 4,
    name: "Abdur Rahman",
    course: "Data Science Fundamentals",
    batch: "Batch 32",
    role: "Data Analyst",
    company: "Cryption Verse",
    image: "https://i.pravatar.cc/150?u=a042581f4e290260244",
    companyLogo: "https://ui-avatars.com/api/?name=C+V&background=fff&color=000",
    category: "Data Engineering"
  },
  {
    id: 5,
    name: "Sarah Jenkins",
    course: "Digital Marketing Pro",
    batch: "Batch 12",
    role: "SEO Specialist",
    company: "MarketHub",
    image: "https://i.pravatar.cc/150?u=a042581f4e290260249",
    companyLogo: "https://ui-avatars.com/api/?name=M+H&background=fff&color=000",
    category: "Business & Marketing"
  },
  {
    id: 6,
    name: "David Chen",
    course: "MERN Stack Development",
    batch: "Batch 15",
    role: "React Developer",
    company: "TechFlow",
    image: "https://i.pravatar.cc/150?u=a042581f4e290260241",
    companyLogo: "https://ui-avatars.com/api/?name=T+F&background=fff&color=000",
    category: "Web & App Development"
  },
  {
    id: 7,
    name: "Emily Davis",
    course: "Python for Data Science",
    batch: "Batch 09",
    role: "Jr. Data Engineer",
    company: "DataCorp",
    image: "https://i.pravatar.cc/150?u=a042581f4e290260242",
    companyLogo: "https://ui-avatars.com/api/?name=D+C&background=fff&color=000",
    category: "Data Engineering"
  },
  {
    id: 8,
    name: "Michael Brown",
    course: "Product Management 101",
    batch: "Batch 21",
    role: "Associate PM",
    company: "InnovateX",
    image: "https://i.pravatar.cc/150?u=a042581f4e290260243",
    companyLogo: "https://ui-avatars.com/api/?name=I+X&background=fff&color=000",
    category: "Product Management"
  }
];