// src/components/dashboard/CourseList.tsx
import React from "react";
import RecordedCourseCard from "@/src/components/MyCourses/RecordedCourseCard";
import LiveOwnedCourseCard from "@/src/components/MyCourses/LiveOwnedCourseCard";
import EbookOwnedCard from "./EbookOwnedCard";

interface CourseListProps {
  items: any[];
  type: "recorded" | "live" | "ebook";
}

const CourseList = ({ items = [], type }: CourseListProps) => {
  
  // Safety check: items.length is now safe because items defaults to []
  if (items.length === 0) {
    return (
      <div className="py-20 text-center bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">
          No {type} items found in your library.
        </p>
      </div>
    );
  }

  return (
    <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* 1. Recorded Courses Grid */}
      {type === "recorded" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((course) => (
            <RecordedCourseCard key={course.id} course={course} />
          ))}
        </div>
      )}

      {/* 2. Live Courses List */}
      {type === "live" && (
        <div className="space-y-5 max-w-4xl">
          {items.map((course) => (
            <LiveOwnedCourseCard key={course.id} live={course} />
          ))}
        </div>
      )}

      {/* 3. E-books Grid */}
      {type === "ebook" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((ebook) => (
            <EbookOwnedCard key={ebook.id} ebook={ebook} />
          ))}
        </div>
      )}
    </section>
  );
};

export default CourseList;