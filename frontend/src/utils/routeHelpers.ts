// src/utils/routeHelpers.ts
export const getCourseUrl = (course: any) => {
  if (!course) return '#';
  
  // Logic matches your FeaturedCoursesSection
  const isLive = course.course_type === "LIVE";
  
  return isLive 
    ? `/courses/live/${course.slug}` 
    : `/courses/recorded/${course.slug}`;
};

export const getBookUrl = (book: any) => {
  return `/ebooks/${book.slug}`;
};