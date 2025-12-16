import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../../utils/constants';

const HeroSection = () => {
  return (
    <section className="relative pt-20 pb-32 bg-white dark:bg-slate-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              Next-Gen Learning Platform
            </span>

            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-slate-100 mb-6">
              Leap into the future with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                GradLeap
              </span>
            </h1>

            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10">
              Unlock your potential with industry-leading courses in Software Engineering, Data Science, and Research.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to={ROUTES.COURSES}
                className="px-8 py-4 bg-primary text-white rounded-xl font-semibold flex items-center gap-2 hover:bg-secondary"
              >
                Explore Courses <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to={ROUTES.CONSULTANCY}
                className="px-8 py-4 border border-slate-300 dark:border-slate-700
             rounded-xl font-semibold
             text-slate-700 dark:text-slate-300
             hover:text-primary hover:border-primary"
              >
                Book Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
