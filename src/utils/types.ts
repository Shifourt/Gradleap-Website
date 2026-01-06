export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface CourseCardProps {
  id: number;
  slug: string;
  title: string;
  instructor: string;
  price: number;
  rating: number;
  image: string;
  duration: string;
  category: string;
}

export interface LiveClass {
  id: number;
  slug: string;
  title: string;
  instructor: string;
  price: number;
  rating: number;
  image: string; 
  category: string;
  duration: string;
  level: string;
  language: string;
  enrolled: boolean;
  startTime?: string; 
  meetLink?: string;
  description: string;
  whatYouWillLearn: string[];
  curriculum: { title: string; lessons: number }[];
  lastUpdated: string;
}