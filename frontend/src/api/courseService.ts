import api from './axios';

export const getCourses = async (): Promise<any[]> => {
  const data = await api.get('/courses/') as any;
  const list = Array.isArray(data) ? data : (data.results || []);
  return list.sort((a: any, b: any) => (a.title || '').localeCompare(b.title || ''));
};

export const getLatestCourses = async (): Promise<any[]> => {
  const data = await api.get('/courses/') as any;
  const list = Array.isArray(data) ? data : (data.results || []);
  return list.sort((a: any, b: any) => 
    new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
  ).slice(0, 4);
};

export const getLiveClasses = async (): Promise<any[]> => {
  const data = await api.get('/courses/') as any;
  const list = Array.isArray(data) ? data : (data.results || []);
  return list.filter((c: any) => c.course_type === 'LIVE');
};

export const getCourseBySlug = async (slug: string, forceFresh = false): Promise<any> => {
  const url = forceFresh ? `/courses/${slug}/?_t=${Date.now()}` : `/courses/${slug}/`;
  return api.get(url);
};

export const getCourseCategories = async (): Promise<any[]> => {
  return api.get('/course-categories/');
};
