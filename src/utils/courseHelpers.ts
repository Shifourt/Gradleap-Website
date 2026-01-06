// courseHelpers.ts
import { MOCK_COURSES } from './constants';

export const allCourses = MOCK_COURSES;

export const recordedCourses = MOCK_COURSES.filter(
  (course) => !course.isLive
);

export const liveCourses = MOCK_COURSES.filter(
  (course) => course.isLive
);
