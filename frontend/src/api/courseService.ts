import api from './axios';

export const getCourses = async (): Promise<any[]> => {
  return api.get('/courses/').then(res => {
    const data = (res as any).results || res;
    // Sort alphabetically by title
    return data.sort((a: any, b: any) => (a.title || '').localeCompare(b.title || ''));
  });
};

export const getLatestCourses = async (): Promise<any[]> => {
  return api.get('/courses/').then(res => {
    const data = (res as any).results || res;
    // Sort by created_at descending
    return data.sort((a: any, b: any) => 
      new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
    ).slice(0, 4);
  });
};

export const getLiveClasses = async (): Promise<any[]> => {
  return api.get('/courses/').then(res => {
    const data = (res as any).results || res;
    return data.filter((c: any) => c.course_type === 'LIVE');
  });
};

export const getCourseBySlug = async (slug: string, forceFresh = false): Promise<any> => {
  const url = forceFresh ? `/courses/${slug}/?_t=${Date.now()}` : `/courses/${slug}/`;
  return api.get(url);
};

export const getCourseCategories = async (): Promise<any[]> => {
  return api.get('/course-categories/');
};
