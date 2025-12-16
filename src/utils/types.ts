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
  date: string;
  time: string;
  description: string;
  duration: string;
  enrolled: boolean;
  meetLink?: string;
  thumbnail: string;
}