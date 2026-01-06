import RecordedCourseCard from "@/src/components/MyCourses/RecordedCourseCard";
import LiveOwnedCourseCard from "@/src/components/MyCourses/LiveOwnedCourseCard";
import { MOCK_COURSES } from "@/src/utils/constants";
import { BookOpen, Video, Award } from "lucide-react";
import { useOutletContext } from "react-router-dom";

const DashboardHome = () => {
  const { activeType } = useOutletContext<{ activeType: "recorded" | "live" }>();

  // ----------------------------------
  // Unified course filtering
  // ----------------------------------
  const enrolledCourses = MOCK_COURSES.filter(c => c.enrolled);

  const recordedCourses = enrolledCourses.filter(c => !c.isLive);
  const liveCourses = enrolledCourses.filter(c => c.isLive);

  const activeCourses =
    activeType === "recorded" ? recordedCourses : liveCourses;

  return (
    <div className="max-w-7xl mx-auto">

      {/* ================= HEADER ================= */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">
          {activeType === "recorded" ? "Recorded Courses" : "Live Courses"}
        </h1>
        <p className="text-sm text-muted">
          Continue your learning journey
        </p>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        <div className="card p-4 text-center">
          <BookOpen className="mx-auto mb-2 text-primary" />
          <p className="text-xl font-bold">{recordedCourses.length}</p>
          <p className="text-xs text-muted">Recorded</p>
        </div>

        <div className="card p-4 text-center">
          <Video className="mx-auto mb-2 text-primary" />
          <p className="text-xl font-bold">{liveCourses.length}</p>
          <p className="text-xs text-muted">Live</p>
        </div>

        <div className="card p-4 text-center hidden sm:block">
          <Award className="mx-auto mb-2 text-primary" />
          <p className="text-xl font-bold">2</p>
          <p className="text-xs text-muted">Certificates</p>
        </div>
      </div>

      {/* ================= COURSES ================= */}
      {activeCourses.length === 0 ? (
        <p className="text-muted">
          You haven’t enrolled in any {activeType} courses yet.
        </p>
      ) : (
        <>
          {activeType === "recorded" ? (
            <section>
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-semibold">Recorded Courses</h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {recordedCourses.map(course => (
                  <RecordedCourseCard
                    key={course.id}
                    course={course}
                  />
                ))}
              </div>
            </section>
          ) : (
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Video className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-semibold">Live Courses</h2>
              </div>

              <div className="space-y-5 max-w-4xl">
                {liveCourses.map(course => (
                  <LiveOwnedCourseCard
                    key={course.id}
                    live={course}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default DashboardHome;
