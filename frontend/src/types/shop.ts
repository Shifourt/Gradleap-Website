import { Course as BaseCourse, Book as BaseBook, Category as BaseCategory } from '../utils/types';

export interface Category extends BaseCategory {}

export interface Course extends BaseCourse {
  shopType?: 'course';
}

export interface Book extends BaseBook {
  shopType?: 'book';
}

export type ShopItem = (Course & { shopType: 'course' }) | (Book & { shopType: 'book' });
