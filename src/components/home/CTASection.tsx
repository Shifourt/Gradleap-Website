import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';

const CTASection = () => {
  return (
    <section className="py-24 section relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/20 rounded-full blur-3xl opacity-40" />

      <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
        <div className="bg-primary dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl p-12 md:p-20 text-white shadow-2xl shadow-primary/30">
          <h2 className="text-3xl text-white dark:text-slate-100 md:text-4xl font-bold mb-6">
            Ready to transform your career?
          </h2>

          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of students who have successfully transitioned into
            top-tier tech roles and universities.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to={ROUTES.REGISTER}
              className="px-8 py-4 bg-white text-primary rounded-xl font-bold hover:bg-gray-100 transition"
            >
              Join for Free
            </Link>

            <Link
              to={ROUTES.CAREER_SUPPORT}
              className="px-8 py-4 bg-primary/20 border border-white/30 backdrop-blur-sm text-white rounded-xl font-bold hover:bg-primary/30 transition"
            >
              Career Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
