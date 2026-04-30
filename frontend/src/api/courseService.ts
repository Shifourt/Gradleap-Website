import api from './axios';
import { Course, Category } from '../types/shop';

const safeExtract = (data: any): any[] => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  if (data && Array.isArray(data.data)) return data.data;
  return [];
};

export const getCourses = async (params: any = {}): Promise<Course[]> => {
  const res = await api.get('/courses/', { params }) as any;
  const list = safeExtract(res);
  return list.sort((a: any, b: any) => (a.title || '').localeCompare(b.title || ''));
};

export const getLatestCourses = async (): Promise<Course[]> => {
  const res = await api.get('/courses/') as any;
  const list = safeExtract(res);
  return list.sort((a: any, b: any) => 
    new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
  ).slice(0, 4);
};

export const getLiveClasses = async (): Promise<Course[]> => {
  const res = await api.get('/courses/') as any;
  const list = safeExtract(res);
  return list.filter((c: any) => c.course_type === 'LIVE');
};

export const getCourseBySlug = async (slug: string, forceFresh = false): Promise<Course> => {
  const url = forceFresh ? `/courses/${slug}/?_t=${Date.now()}` : `/courses/${slug}/`;
  return api.get(url);
};

export const getCourseCategories = async (): Promise<Category[]> => {
  const res = await api.get('/course-categories/') as any;
  return safeExtract(res);
};
