import { useState, useEffect } from "react";
import api from "@/src/api/axios";

export const useEnrolledCourses = (user: any) => {
  const [recordedCourses, setRecordedCourses] = useState<any[]>([]);
  const [liveCourses, setLiveCourses] = useState<any[]>([]);
  const [enrolledEbooks, setEnrolledEbooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserLibrary = async () => {
      if (!user) return;
      setLoading(true);
      
      try {
        const [coursesRes, batchesRes, booksRes] = await Promise.all([
          api.get('/my-courses/'),
          api.get('/my-batches/'),
          api.get('/my-books/')
        ]);

        // Log these to your console (F12) to see exactly what the backend sends!
        console.log("Courses API Response:", coursesRes.data);

        // Robust check: Use .results if it exists, otherwise use .data, otherwise empty array
        setRecordedCourses(coursesRes.data.results || (Array.isArray(coursesRes.data) ? coursesRes.data : []));
        setLiveCourses(batchesRes.data.results || (Array.isArray(batchesRes.data) ? batchesRes.data : []));
        setEnrolledEbooks(booksRes.data.results || (Array.isArray(booksRes.data) ? booksRes.data : []));

      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserLibrary();
  }, [user]);

  return { loading, recordedCourses, liveCourses, enrolledEbooks };
};