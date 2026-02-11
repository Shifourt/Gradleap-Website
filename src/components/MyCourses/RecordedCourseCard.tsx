import React from "react";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes/routes";
import { SmartImage } from "../SmartImage"; 

const RecordedCourseCard = ({ course }: any) => {
  return (
    <div className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all h-full">
      
      {/* Image Section */}
      <div className="relative h-40 w-full">
        <SmartImage
          src={course.image || course.thumbnail}
          alt={course.title}
          maxSizeKB={100}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 leading-tight">
          {course.title}
        </h3>

        {/* Metadata: Duration */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wide mb-6 mt-auto">
          <Clock className="w-3.5 h-3.5 text-primary" />
          <span>{course.duration || "Self Paced"}</span>
        </div>

        {/* Action Link */}
        <Link
          to={ROUTES.COURSE_VIDEOS(course.slug)}
          className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest hover:underline"
        >
          Continue Learning
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default RecordedCourseCard;