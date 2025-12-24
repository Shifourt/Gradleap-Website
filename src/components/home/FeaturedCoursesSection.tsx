import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Users, Clock, Calendar, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
// Adjust the import path to where your dummy data file lives
import { MOCK_COURSES, MOCK_LIVE_CLASSES } from '../../utils/constants'; 
import { ROUTES } from '@/src/routes/routes';

const FeaturedCoursesSection = () => {
  const [activeTab, setActiveTab] = useState('live');

  // Helper to format date for Live classes
  const formatDate = (dateString) => {
    if (!dateString) return "Coming Soon";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const coursesToDisplay = activeTab === 'live' ? MOCK_LIVE_CLASSES : MOCK_COURSES;

  return (
    <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
              Choose your <span className="text-primary">Learning Path</span>
            </h2>
            <p className="text-slate-500 max-w-lg">
              Whether you prefer real-time interaction or self-paced learning, we have the perfect curriculum for you.
            </p>
          </div>

          {/* Toggle Switch */}
          <div className="flex bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
            {[
              { id: 'live', label: 'Live Batches', icon: Users },
              { id: 'recorded', label: 'Recorded', icon: PlayCircle }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                  activeTab === tab.id ? 'text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-lg shadow-lg"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <tab.icon className="w-4 h-4" /> {tab.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {coursesToDisplay.slice(0, 2).map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group flex flex-col h-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-bold text-white bg-white/20 backdrop-blur-md border border-white/20 rounded-full">
                      {course.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                      <Star className="w-3 h-3 fill-current" />
                      {course.rating}
                    </div>
                    <span className="text-primary font-bold text-lg">${course.price}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-2">
                    {course.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-6 flex-grow">
                    {course.description}
                  </p>
                  
                  {/* Meta Details */}
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-500 border-t border-slate-200 dark:border-slate-800 pt-4 mb-6">
                    {activeTab === 'live' ? (
                      <>
                        <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                          <Calendar className="w-3.5 h-3.5" />
                          Starts {formatDate(course.startTime)}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {course.duration}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5" />
                          {course.level}
                        </span>
                      </>
                    )}
                  </div>

                  <Link 
                    to={activeTab === 'live' ? ROUTES.LIVE_COURSE_DETAILS(course.slug) : ROUTES.COURSE_DETAILS(course.slug)} 
                    className="w-full py-3 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-center gap-2"
                  >
                    View Curriculum <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
            
            {/* "View All" Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-primary/50 group cursor-pointer min-h-[400px]"
            >
              <Link
                to={activeTab === 'live' ? ROUTES.LIVE_COURSES : ROUTES.COURSES}
                className="flex flex-col items-center justify-center"
              >
                <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <ArrowRight className="w-8 h-8 text-slate-400 group-hover:text-primary" />
                </div>

                <h3 className="text-lg font-bold text-slate-600 dark:text-slate-400">
                  View All {activeTab === 'live' ? 'Live ' : ''}Courses
                </h3>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCoursesSection;