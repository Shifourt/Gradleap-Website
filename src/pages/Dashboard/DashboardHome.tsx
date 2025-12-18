import React from "react";
import { BookOpen, Video, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { MOCK_COURSES, MOCK_LIVE_CLASSES } from "../../utils/constants";
import { ROUTES } from "../../utils/constants";

const DashboardHome: React.FC = () => {
  const recordedCourses = MOCK_COURSES.filter(c => c.enrolled);
  const liveCourses = MOCK_LIVE_CLASSES.filter(c => c.enrolled);

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
          Dashboard
        </h1>
        <p className="text-muted mt-1">
          Welcome back! Continue your learning journey.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold">
              {recordedCourses.length}
            </p>
            <p className="text-sm text-muted">
              Recorded Courses
            </p>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <Video className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold">
              {liveCourses.length}
            </p>
            <p className="text-sm text-muted">
              Live Courses
            </p>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <Award className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold">
              2
            </p>
            <p className="text-sm text-muted">
              Certificates Earned
            </p>
          </div>
        </div>
      </div>

      {/* Continue Learning */}
      <div className="card p-6 mb-14">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold">
            Continue Learning
          </h2>
          <Link
            to={ROUTES.MY_COURSES}
            className="text-sm text-primary font-medium hover:underline"
          >
            View all
          </Link>
        </div>

        {recordedCourses.length > 0 ? (
          <div className="flex flex-col sm:flex-row gap-6">
            {recordedCourses.slice(0, 2).map(course => (
              <div
                key={course.id}
                className="flex-1 border border-default rounded-xl p-4"
              >
                <h3 className="font-medium mb-1 line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-sm text-muted mb-3">
                  {course.instructor}
                </p>

                <Link
                  to={ROUTES.COURSE_DETAILS(course.slug)}
                  className="inline-flex items-center gap-2 text-primary font-medium"
                >
                  Resume
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted">
            You haven’t started any courses yet.
          </p>
        )}
      </div>

      {/* Upcoming Live Class */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold mb-4">
          Upcoming Live Class
        </h2>

        {liveCourses.length > 0 ? (
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <img
              src={liveCourses[0].thumbnail}
              alt={liveCourses[0].title}
              className="w-full sm:w-48 h-28 object-cover rounded-xl"
            />

            <div className="flex-1">
              <h3 className="font-semibold mb-1">
                {liveCourses[0].title}
              </h3>
              <p className="text-sm text-muted mb-2">
                {liveCourses[0].date} • {liveCourses[0].time}
              </p>

              <a
                href={liveCourses[0].meetLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium"
              >
                Join Live Session →
              </a>
            </div>
          </div>
        ) : (
          <p className="text-muted">
            No upcoming live classes.
          </p>
        )}
      </div>

    </div>
  );
};

export default DashboardHome;
