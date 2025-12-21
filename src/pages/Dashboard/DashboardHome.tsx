import LiveOwnedCourseCard from "@/src/components/MyCourses/LiveOwnedCourseCard";
import RecordedCourseCard from "@/src/components/MyCourses/RecordedCourseCard";
import { MOCK_COURSES, MOCK_LIVE_CLASSES } from "@/src/utils/constants";
import { BookOpen, Video, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { useOutletContext } from "react-router-dom";

const DashboardHome = () => {
  // Access the state passed from DashboardLayout
  const { activeType } = useOutletContext<{ activeType: string }>();

  const recordedCourses = MOCK_COURSES.filter(c => c.enrolled);
  const liveCourses = MOCK_LIVE_CLASSES.filter(c => c.enrolled);

  const courses = activeType === "recorded" ? recordedCourses : liveCourses;

  return (
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">
          {activeType === "recorded" ? "Recorded Courses" : "Live Courses"}
        </h1>
        <p className="text-sm text-muted">
          Continue your learning journey
        </p>
      </div>

      {/* Stats (Mobile Friendly) */}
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

      {/* Courses */}
      <div className="">
        {courses.length ? (
              <div className="mt-4">
                {activeType === "recorded" ? (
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
                ) : (
                  <section className="mb-14">
                    <div className="flex items-center gap-3 mb-6">
                      <Video className="w-5 h-5 text-primary" />
                      <h2 className="text-xl font-semibold">
                        Live Courses
                      </h2>
                    </div>
                      <div className="space-y-5 max-w-4xl">
                        {liveCourses.map(live => (
                          <LiveOwnedCourseCard key={live.id} live={live} />
                        ))}
                      </div>
                  </section>
                )}
              </div>
        ) : (
          <p className="text-muted">No courses found.</p>
        )}
      </div>
    </div>
  );
};

export default DashboardHome;
