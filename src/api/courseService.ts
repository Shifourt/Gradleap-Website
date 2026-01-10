import api from './axios';

export const getCourses = async (): Promise<any[]> => {
  return api.get('/courses/').then(res => res.data);
};

export const getLiveClasses = async (): Promise<any[]> => {
  // Assuming live classes come from the same endpoint filtered or a specific one
  return api.get('/courses/').then(res => {
    return res.data.filter((c: any) => c.course_type === 'LIVE');
  });
};

export const getCourseBySlug = async (slug: string): Promise<any> => {
  return api.get(`/courses/${slug}/`).then(res => res.data);
};

export const getCourseCategories = async (): Promise<any[]> => {
  return api.get('/course-categories/').then(res => res.data);
};