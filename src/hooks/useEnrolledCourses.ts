// src/hooks/useEnrolledCourses.ts
import { useState, useEffect, useMemo } from "react";
import { getCourses, getCourseBySlug } from "../api/courseService";
import { ebookService } from "../api/ebookService"; // Ensure this path is correct

export const useEnrolledCourses = (user: any) => {
  const [allEnrolledCourses, setAllEnrolledCourses] = useState<any[]>([]);
  const [enrolledEbooks, setEnrolledEbooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEverything = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const purchasedKey = `purchased_${user.username}`;
        const purchases = JSON.parse(localStorage.getItem(purchasedKey) || '[]');
        
        // Filter IDs by type from your local storage structure
        const courseIds = purchases.filter((p: any) => p.type === 'recorded' || p.type === 'live').map((p: any) => p.id);
        const ebookIds = purchases.filter((p: any) => p.type === 'ebook').map((p: any) => p.id);

        // --- FETCH COURSES ---
        const allCourses = await getCourses();
        const myCourseSummaries = allCourses.filter((c: any) => courseIds.includes(c.id));
        const detailedCourses = await Promise.all(
          myCourseSummaries.map(async (c: any) => {
            try { return await getCourseBySlug(c.slug); } catch { return c; }
          })
        );
        setAllEnrolledCourses(detailedCourses);

        // --- FETCH EBOOKS ---
        const allEbooks = await ebookService.getAllEbooks();
        const myEbooks = allEbooks.filter((eb: any) => ebookIds.includes(eb.id));
        setEnrolledEbooks(myEbooks);

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEverything();
  }, [user]);

  const recordedCourses = useMemo(() => allEnrolledCourses.filter(c => c.course_type === "RECORDED"), [allEnrolledCourses]);
  const liveCourses = useMemo(() => allEnrolledCourses.filter(c => c.course_type === "LIVE"), [allEnrolledCourses]);

  return { loading, recordedCourses, liveCourses, enrolledEbooks };
};