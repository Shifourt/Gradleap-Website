import { Course } from "./types";
//Job placements
import Asif from "../assets/humans/asif.png"
import Mithila from "../assets/humans/Mithila.jpeg"
import Ramiz from "../assets/humans/ramiz.jpg"
import Rahul from "../assets/humans/rahul.jpg"
import Rafi from "../assets/humans/rafi.jpg"
import Prince from "../assets/humans/prince.jpeg"
import Shafinaz from "../assets/humans/shafinaz.jpeg"
//Mentors
import Farzana from "../assets/humans/Farzana Karim.jpeg"
import Sady from "../assets/humans/Sady Sarowar.jpeg"
import ramen from "../assets/humans/RAMEN-KUMAR-DAS.jpeg"
import Shahriar from "../assets/humans/Shahriar Jahan Rafi.jpeg"
//Gallery
import gallery1 from "../assets/gallery/1.jpeg"
import gallery2 from "../assets/gallery/2.jpeg"
import gallery3 from "../assets/gallery/3.jpg"
import gallery4 from "../assets/gallery/4.jpeg"
import gallery5 from "../assets/gallery/5.jpeg"
import gallery6 from "../assets/gallery/6.jpeg"
import gallery7 from "../assets/gallery/7.jpg"
import gallery8 from "../assets/gallery/8.jpg"
import gallery9 from "../assets/gallery/9.jpg"
import gallery10 from "../assets/gallery/10.jpg"

// API Configuration
export const API_BASE_URL = (import.meta as any).env?.API_URL || 'http://localhost:8000/api';

export const ROUTES = {};

// Brand Colors (for JS usage if needed outside Tailwind)
export const BRAND_COLORS = {
  primary: '#119E71',
  secondary: '#0a7f5a',
};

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
    enrolled: false,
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
    enrolled: false,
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
  "advanced-django-rest-framework": {
    courseSlug: "advanced-django-rest-framework",
    isLive: false,
    sections: [
      {
        id: 1,
        title: "Introduction & Setup",
        lessons: [
          { id: 1, title: "Welcome", videoUrl: "https://www.youtube.com/watch?v=_ydmP4Jalao", duration: "06:30" }
        ],
      },
    ],
  },
  "react-hooks-deep-dive": {
    courseSlug: "react-hooks-deep-dive",
    isLive: true,
    sections: [
      {
        id: 1,
        title: "Live Recorded Sessions",
        lessons: [
          { id: 1, title: "Session 1: Introduction", videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", duration: "1h 10m", recordedAt: "2023-11-15" }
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
  "Visual Desginer",
  "Product Research & Development",
  "Public Relations",
  "Software Engineer"
];

export const students = [
  {
    id: 1,
    name: "Asif Mahmud",
    course: "Full Stack Web Development",
    batch: "Batch 8",
    role: "Visual Desginer",
    company: "Petrichor Tech Lab",
    image: Asif,
    companyLogo: "https://ui-avatars.com/api/?name=L+I&background=fff&color=000",
    category: "Visual Desginer"
  },
  {
    id: 2,
    name: "Mithila Ghosh",
    course: "Full Stack Web Development",
    batch: "Batch 8",
    role: "Product Research & Development",
    company: "Petrichor Tech Lab",
    image: Mithila,
    companyLogo: "https://ui-avatars.com/api/?name=L+I&background=fff&color=000",
    category: "Product Research & Development"
  },
  {
    id: 3,
    name: "Ramiz Wasid Rahman",
    course: "Full Stack Web Development",
    batch: "Batch 8",
    role: "Public Relations",
    company: "GradLeap",
    image: Ramiz,
    companyLogo: "https://ui-avatars.com/api/?name=L+I&background=fff&color=000",
    category: "Public Relations"
  },
  {
    id: 4,
    name: "Rahul Saha",
    course: "Full Stack Web Development",
    batch: "Batch 8",
    role: "Software Engineer",
    company: "Petrichor Tech Lab",
    image: Rahul,
    companyLogo: "https://ui-avatars.com/api/?name=L+I&background=fff&color=000",
    category: "Software Engineer"
  },
  {
    id: 5,
    name: "Shifat Hossain",
    course: "Full Stack Web Development",
    batch: "Batch 8",
    role: "Software Engineer",
    company: "Petrichor Tech Lab",
    image: Rafi,
    companyLogo: "https://ui-avatars.com/api/?name=L+I&background=fff&color=000",
    category: "Software Engineer"
  },
  {
    id: 6,
    name: "Prince",
    course: "Full Stack Web Development",
    batch: "Batch 8",
    role: "Social Media Manager",
    company: "GradLeap",
    image: Prince,
    companyLogo: "https://ui-avatars.com/api/?name=L+I&background=fff&color=000",
    category: "Social Media Manager"
  },
  {
    id: 7,
    name: "Shafinaz Ferdousi",
    course: "Full Stack Web Development",
    batch: "Batch 8",
    role: "Public Relations",
    company: "GradLeap",
    image: Shafinaz,
    companyLogo: "https://ui-avatars.com/api/?name=L+I&background=fff&color=000",
    category: "Public Relations"
  },
];

// utils/constants.ts (or wherever you keep this)

export const SERVICES_DATA: Record<string, any> = {
  "cv": {
    title: "Professional CV Writing",
    subtitle: "Get a recruiter-ready, ATS-optimized CV tailored to your career goals.",
    description: "Our expert-crafted CVs are designed to pass Applicant Tracking Systems (ATS) and impress hiring managers.",
    features: ["ATS-optimized formatting", "Industry-specific keywords", "Professional layout & structure", "Unlimited revisions"],
    whoIsItFor: ["Students & fresh graduates", "Job seekers & professionals", "Career switchers"],
    serviceKey: "cv",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop"
  },
  "cover-letter": {
    title: "Cover Letter Writing",
    subtitle: "Compelling, personalized cover letters that make recruiters want to meet you.",
    description: "A strong cover letter tells your story beyond your CV. We craft tailored cover letters that highlight your strengths.",
    features: ["Job-specific personalization", "Recruiter-friendly structure", "Clear value proposition", "Industry-aligned tone"],
    whoIsItFor: ["Job applicants", "Career switchers", "International job seekers"],
    serviceKey: "cover-letter",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop"
  },
  "portfolio": {
    title: "Portfolio Development",
    subtitle: "Showcase your work professionally and make a strong first impression.",
    description: "We help you create a clean, structured, and visually appealing portfolio that highlights your strengths.",
    features: ["Custom portfolio structure", "Project case study writing", "Modern UI & clean design"],
    whoIsItFor: ["Developers", "Designers", "Freelancers"],
    serviceKey: "portfolio",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    extraGrid: [
      { icon: "Code", title: "Developer Portfolio", text: "Showcase projects and tech stack." },
      { icon: "Palette", title: "Design Portfolio", text: "Present visual work and thinking." },
      { icon: "Layout", title: "General Portfolio", text: "Perfect for any industry." }
    ]
  },
  "sop": {
    title: "Statement of Purpose",
    subtitle: "Well-structured, persuasive SOPs that strengthen your applications.",
    description: "Clearly express your academic journey, goals, and motivation in a professional narrative.",
    features: ["University-specific SOP", "Visa-friendly structure", "Plagiarism-free content"],
    whoIsItFor: ["Bachelor’s, Master’s, or PhD students", "Scholarship applicants", "Study visa applicants"],
    serviceKey: "sop",
    image: "https://images.unsplash.com/photo-1456324854829-258c2583b9a5?q=80&w=2070&auto=format&fit=crop"
  },
  "video-resume": {
    title: "Video Resume Creation",
    subtitle: "Stand out to recruiters with a professional, engaging video resume.",
    description: "We help you script, structure, and present a polished video resume tailored to your goals.",
    features: ["Professional video script", "Guidance on camera presence", "LinkedIn optimization"],
    whoIsItFor: ["Sales & Marketing pros", "Creative professionals", "Tech leaders"],
    serviceKey: "video-resume",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop",
    extraGrid: [
      { icon: "Camera", title: "Camera Setup", text: "Angles and lighting tips." },
      { icon: "Mic", title: "Audio Quality", text: "Clear delivery and pace." },
      { icon: "Video", title: "Presentation", text: "Structured storytelling." }
    ]
  }
};

export const TRAINERS = [
  {
    id: 1,
    name: "Shahriar Jahan Rafi",
    image: Shahriar,
    role: "Lead Mentor & Career Consultant",
    qualifications:
      "BSc in CSE | MS in Applied Statistics & Data Science (JU) | MS in Computer Science & Technology (Chd, China) | ACMP (IBA, DU)",
    details:
      "Founder & CEO at Petrichor Tech Lab. Lead Mentor & Career Consultant at GradLeap with 8+ years of industry experience. Trained over 10,000 learners in programming, AI, and emerging technologies.",
  },
  {
    id: 2,
    name: "Farzana Karim Hridi",
    image: Farzana,
    role: "Lecturer in English | ELT Expert & Phonics Specialist",
    qualifications:
      "MA in ELT (University of Dhaka), BA (Hons) in English",
    details:
      "Researcher and Curriculum & Assessment Designer. Faculty at CIML and Cambrian School & College. Language Instructor at GradLeap, specializing in ELT and Phonics education.",
  },
  {
    id: 3,
    name: "Sady Sarowar",
    image: Sady,
    role: "Co-ordinator | Presentation Team",
    qualifications:
      "Public Relations, Marketing, and ICT Coordination",
    details:
      "Co-ordinator of the Presentation Team under the PR, Marketing & ICT Taskforce of Bangladesh Scouts, Rover Region. Actively involved in communication strategy, digital coordination, and presentation management."
  },
  {
    id: 4,
    name: "Prince Moulik",
    image: Prince,
    role: "Mentor | Digital Marketing & Media Communication",
    qualifications:
      "MSS, BSS in Mass Communication | Digital Marketing & Graphics Design (NSDA, Level-4)",
    details:
      "Mentor specializing in digital marketing strategy, branding, and visual communication. Experienced in media communication, content design, and practical marketing execution.",
  },
  {
    id: 5,
    name: "Ramen Kumar Das",
    image: ramen,
    role: "Mentor | NLP, Machine Learning & Deep Learning",
    qualifications:
      "M.Sc. Eng. in Information Security (Ongoing, BUET) | MIT (Jahangirnagar University) | B.Sc. in ICE (PUST)",
    details:
      "A researcher and educator specializing in Artificial Intelligence and Information Security. He leads advanced courses in Natural Language Processing (NLP), Machine Learning, and Deep Learning.",
  },
];

// Image Sets for gallerysection home
export const rowOneImages = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
];
export const rowTwoImages = [
  gallery6,
  gallery7,
  gallery8,
  gallery9,
  gallery10,
];