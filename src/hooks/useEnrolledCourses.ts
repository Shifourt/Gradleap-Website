import { useState, useEffect } from "react";
import api from "../api/axios";

export const useEnrolledCourses = (user: any) => {
  const [recordedCourses, setRecordedCourses] = useState<any[]>([]);
  const [liveCourses, setLiveCourses] = useState<any[]>([]);
  const [enrolledEbooks, setEnrolledEbooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      setLoading(true);
      console.log("🔄 STARTING LIBRARY SYNC...");

      // 1. Fetch Recorded Courses
      try {
        const res = await api.get("/my-courses/");
        console.log("📦 Courses API Response:", res.data);
        setRecordedCourses(res.data.results || []);
      } catch (error) {
        console.error("❌ Failed to fetch Courses:", error);
      }

      // 2. Fetch Live Batches
      try {
        const res = await api.get("/my-batches/");
        console.log("📹 Batches API Response:", res.data);
        setLiveCourses(res.data.results || []);
      } catch (error) {
        console.error("❌ Failed to fetch Batches:", error);
      }

      // 3. Fetch Books (The Critical Part)
      try {
        // We log the exact endpoint we are hitting
        console.log("📚 Fetching Books from: /my-books/");
        const res = await api.get("/my-books/");
        
        console.log("📚 Books API RAW Data:", res.data);

        // Safety Check: Ensure we don't save 'undefined' or empty objects
        const validBooks = (res.data.results || []).filter((item: any) => item && item.id);
        
        console.log("✅ Validated Books List:", validBooks);
        setEnrolledEbooks(validBooks);

      } catch (error) {
        console.error("❌ Failed to fetch Books:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  return { loading, recordedCourses, liveCourses, enrolledEbooks };
};