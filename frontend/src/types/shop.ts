import { Course as BaseCourse, Book as BaseBook, Category as BaseCategory, FreeResource as BaseResource, Bundle as BaseBundle } from '../utils/types';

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

export interface Bundle extends BaseBundle {
  shopType?: 'bundle';
}

export type ShopItem = 
  | (Course & { shopType: 'course' }) 
  | (Book & { shopType: 'book' }) 
  | (Resource & { shopType: 'resource' }) 
  | (Bundle & { shopType: 'bundle' });
