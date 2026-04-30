import { useQuery } from "@tanstack/react-query";
import { getCourses, getCourseBySlug } from "../api/courseService";

export const useCourses = () => {
  return useQuery({
    queryKey: ['courses'],
    queryFn: getCourses,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useCourseDetail = (slug: string | undefined) => {
  return useQuery({
    queryKey: ['course', slug],
    queryFn: () => getCourseBySlug(slug!),
    enabled: !!slug,
    staleTime: 15 * 60 * 1000, // 15 minutes
  });
};
