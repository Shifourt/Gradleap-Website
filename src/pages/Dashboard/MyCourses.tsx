import React from "react";
import { BookOpen, Video } from "lucide-react";
import { MOCK_COURSES, MOCK_LIVE_CLASSES } from "../../utils/constants";
import RecordedCourseCard from "../../components/MyCourses/RecordedCourseCard";
import LiveOwnedCourseCard from "../../components/MyCourses/LiveOwnedCourseCard";

const MyCourses: React.FC = () => {
  const recordedCourses = MOCK_COURSES.filter(c => c.enrolled);
  const liveCourses = MOCK_LIVE_CLASSES.filter(c => c.enrolled);

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">

      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-10">
        My Courses
      </h1>

      {/* LIVE COURSES */}
      <section className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <Video className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold">
            Live Courses
          </h2>
        </div>

        {liveCourses.length === 0 ? (
          <p className="text-muted">No live classes enrolled yet.</p>
        ) : (
          <div className="space-y-5 max-w-4xl">
            {liveCourses.map(live => (
              <LiveOwnedCourseCard key={live.id} live={live} />
            ))}
          </div>
        )}
      </section>

      {/* RECORDED COURSES */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold">
            Recorded Courses
          </h2>
        </div>

        {recordedCourses.length === 0 ? (
          <p className="text-muted">You haven’t enrolled in any recorded courses yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recordedCourses.map(course => (
              <RecordedCourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default MyCourses;
