export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Course {
  id: number;
  title: string;
  slug: string;
  thumbnail: string;
  instructor_name: string;
  category: Category;
  course_type: 'LIVE' | 'RECORDED';
  level: string;
  language: string;
  price: number;
  discounted_price?: number;
  is_discounted: boolean;
  shopType?: 'course';
}

export interface Book {
  id: number;
  title: string;
  slug: string;
  thumbnail: string;
  author: string;
  category: Category;
  release_date?: string;
  price: number;
  discounted_price?: number;
  is_discounted: boolean;
  shopType?: 'book';
  is_featured?: boolean;
  featured?: boolean;
}

export type ShopItem = (Course & { shopType: 'course' }) | (Book & { shopType: 'book' });
