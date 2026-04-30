import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";

// Helper to safely extract arrays from any API response structure
const safeExtract = (data: any) => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  if (data && Array.isArray(data.data)) return data.data;
  return [];
};

export const useEnrolledCourses = (user: any) => {
  // 1. Recorded Courses Query
  const { data: recordedCourses = [], isLoading: isLoadingRecorded } = useQuery({
    queryKey: ['enrolled', 'recorded', user?.id],
    queryFn: async () => {
      const res = await api.get("/my-courses/");
      return safeExtract(res);
    },
    enabled: !!user,
  });

  // 2. Live Batches Query
  const { data: liveCourses = [], isLoading: isLoadingLive } = useQuery({
    queryKey: ['enrolled', 'live', user?.id],
    queryFn: async () => {
      const res = await api.get("/my-batches/");
      return safeExtract(res);
    },
    enabled: !!user,
  });

  // 3. Ebooks Query
  const { data: enrolledEbooks = [], isLoading: isLoadingBooks } = useQuery({
    queryKey: ['enrolled', 'books', user?.id],
    queryFn: async () => {
      const res = await api.get("/my-books/");
      return safeExtract(res);
    },
    enabled: !!user,
  });

  const loading = isLoadingRecorded || isLoadingLive || isLoadingBooks;

  return { loading, recordedCourses, liveCourses, enrolledEbooks };
};