import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES, MOCK_COURSES } from '../../utils/constants';
import CourseCard from '../CourseCard';

const FeaturedCoursesSection = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold">Featured Courses</h2>
            <p className="text-gray-500 mt-2">Top-rated content curated for you</p>
          </div>
          <Link to={ROUTES.COURSES} className="text-primary flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_COURSES.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCoursesSection;
