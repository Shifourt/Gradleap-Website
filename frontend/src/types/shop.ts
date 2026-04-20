import { Course as BaseCourse, Book as BaseBook, Category as BaseCategory, FreeResource as BaseResource } from '../utils/types';

export interface Category extends BaseCategory {}

export interface Course extends BaseCourse {
  shopType?: 'course';
}

export interface Book extends BaseBook {
  shopType?: 'book';
}

export interface Resource extends BaseResource {
  shopType?: 'resource';
}

export type ShopItem = (Course & { shopType: 'course' }) | (Book & { shopType: 'book' }) | (Resource & { shopType: 'resource' });
