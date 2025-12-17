import React from "react";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes/routes";

const RecordedCourseCard = ({ course }: any) => {
  return (
    <div className="card overflow-hidden hover:shadow-lg transition">

      <img
        src={course.image}
        alt={course.title}
        className="h-40 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="font-semibold mb-2 line-clamp-2">
          {course.title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-muted mb-4">
          <Clock className="w-4 h-4" />
          {course.duration}
        </div>

        <Link
          to={ROUTES.COURSE_DETAILS(course.slug)}
          className="inline-flex items-center gap-2 text-primary font-medium"
        >
          Continue Learning
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default RecordedCourseCard;
