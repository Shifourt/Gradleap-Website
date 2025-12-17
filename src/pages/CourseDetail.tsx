import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Star, Clock, User, PlayCircle } from 'lucide-react';
import { MOCK_COURSES } from '../utils/constants';

const CourseDetail: React.FC = () => {
  const { slug } = useParams();
  const course = MOCK_COURSES.find(c => c.slug === slug);

  if (!course) {
    return (
      <div className="py-20 text-center text-slate-600 dark:text-slate-400">
        Course not found
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* Image */}
        <div>
          <img
            src={course.image}
            alt={course.title}
            className="rounded-2xl shadow-md w-full"
          />
        </div>

        {/* Info */}
        <div className="lg:col-span-2 space-y-6">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {course.title}
          </h1>

          <p className="text-slate-600 dark:text-slate-400">
            {course.description}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap gap-6 text-sm text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <User className="w-4 h-4" />
              {course.instructor}
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500" />
              {course.rating}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {course.duration}
            </span>
          </div>

          {/* CTA */}
          <div className="pt-6 border-t border-default flex items-center justify-between">
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              ${course.price}
            </span>

            <Link
              to={`/checkout/course/${course.slug}`}
              className="btn-primary px-8"
            >
                <PlayCircle className="w-5 h-5" />
                Enroll Now
            </Link>
          </div>
        </div>
      </div>

      {/* Curriculum */}
      <div className="mt-14 card p-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Course Curriculum
        </h2>

        <div className="space-y-3">
          {course.curriculum.map((section, index) => (
            <div
              key={index}
              className="flex justify-between items-center p-4 rounded-lg bg-slate-50 dark:bg-slate-800"
            >
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {section.title}
              </span>
              <span className="text-sm text-slate-500">
                {section.lessons} lessons
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
