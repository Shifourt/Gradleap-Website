import api from './axios';
import { CourseCardProps, LiveClass } from '../src/utils/types';
import { MOCK_COURSES, MOCK_LIVE_CLASSES } from '../src/utils/constants';

export const getCourses = async (): Promise<CourseCardProps[]> => {
  // return api.get('/courses/').then(res => res.data);
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_COURSES as any), 800);
  });
};

export const getLiveClasses = async (): Promise<LiveClass[]> => {
  // return api.get('/live/').then(res => res.data);
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_LIVE_CLASSES), 800);
  });
};