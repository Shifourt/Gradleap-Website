// courseHelpers.ts
import { MOCK_COURSES } from './constants';
import { MOCK_COURSE_CONTENT } from './constants';

export const allCourses = MOCK_COURSES;

export const recordedCourses = MOCK_COURSES.filter(
  (course) => !course.isLive
);

export const liveCourses = MOCK_COURSES.filter(
  (course) => course.isLive
);

// Converts the Object into an Array for filtering
const allContentArray = Object.values(MOCK_COURSE_CONTENT);

export const recordedCourseContent = allContentArray.filter(
  (content) => !content.isLive
);

export const liveCourseContent = allContentArray.filter(
  (content) => content.isLive
);

/**
 * Helper to get content by slug
 */
export const getCourseContentBySlug = (slug: string) => {
  return MOCK_COURSE_CONTENT[slug] || null;
};