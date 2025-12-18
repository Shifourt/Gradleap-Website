import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MOCK_COURSES } from '../../utils/constants';
import { ROUTES } from '../../routes/routes';
import CourseCard from '../CourseCard';

const FeaturedCoursesSection = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold">Featured Courses</h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2">Top-rated content curated for you</p>
          </div>
          <Link to={ROUTES.COURSES} className="text-primary flex items-center gap-1 hover:underline">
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
