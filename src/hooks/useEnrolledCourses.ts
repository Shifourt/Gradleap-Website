import { useState, useEffect } from "react";
import api from "../api/axios";

// Helper to safely extract arrays from any API response structure
const safeExtract = (data: any) => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  if (data && Array.isArray(data.data)) return data.data;
  return [];
};

export const useEnrolledCourses = (user: any) => {
  const [recordedCourses, setRecordedCourses] = useState<any[]>([]);
  const [liveCourses, setLiveCourses] = useState<any[]>([]);
  const [enrolledEbooks, setEnrolledEbooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      setLoading(true);
      
      try {
        // 1. Fetch Recorded Courses
        const courseRes = await api.get("/my-courses/");
        // console.log("📦 Recorded Raw:", courseRes.data); 
        setRecordedCourses(safeExtract(courseRes.data));

        // 2. Fetch Live Batches
        const batchRes = await api.get("/my-batches/");
        // console.log("📹 Batches Raw:", batchRes.data);
        setLiveCourses(safeExtract(batchRes.data));

        // 3. Fetch Books
        const bookRes = await api.get("/my-books/");
        // console.log("📚 Books Raw:", bookRes.data);
        setEnrolledEbooks(safeExtract(bookRes.data));

      } catch (error) {
        console.error("❌ Data Sync Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  return { loading, recordedCourses, liveCourses, enrolledEbooks };
};