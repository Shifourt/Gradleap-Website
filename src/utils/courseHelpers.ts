import { MOCK_COURSES, MOCK_LIVE_CLASSES } from './constants';

export const recordedCourses = MOCK_COURSES.filter(
  course => !course.isLive
);

export const liveCourses = MOCK_LIVE_CLASSES;
