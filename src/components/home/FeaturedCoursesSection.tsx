import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Users, Clock, Calendar, ArrowRight, Star, Sparkles, Layout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_COURSES, MOCK_LIVE_CLASSES } from '../../utils/constants'; 
import { ROUTES } from '../../routes/routes';

const FeaturedCoursesSection = () => {
  const [activeTab, setActiveTab] = useState('live');

  const formatDate = (dateString: string) => {
    if (!dateString) return "Coming Soon";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const coursesToDisplay = activeTab === 'live' ? MOCK_LIVE_CLASSES : MOCK_COURSES;

  return (
    <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="p-2 bg-primary/10 rounded-lg">
                <Sparkles className="w-4 h-4 text-primary" />
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Curated Learning</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Leap Ahead?</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400">
              Pick a path that fits your schedule. From intensive live bootcamps to flexible recorded modules.
            </p>
          </motion.div>

          {/* Tab Switcher - Now more tactile */}
          <div className="flex bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner">
            {[
              { id: 'live', label: 'Live Batches', icon: Users, desc: 'Interactive' },
              { id: 'recorded', label: 'Recorded', icon: PlayCircle, desc: 'Self-Paced' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-3 rounded-xl text-sm font-bold transition-all duration-500 ${
                  activeTab === tab.id ? 'text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 bg-primary rounded-xl shadow-lg shadow-primary/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex flex-col items-center">
                   <div className="flex items-center gap-2">
                     <tab.icon className="w-4 h-4" /> {tab.label}
                   </div>
                   <span className={`text-[9px] uppercase tracking-tighter opacity-60 ${activeTab === tab.id ? 'text-white' : 'text-slate-400'}`}>
                     {tab.desc}
                   </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Courses Display Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {coursesToDisplay.slice(0, 2).map((course, index) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500"
              >
                {/* Image Wrap */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                  
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white bg-primary/80 backdrop-blur-md rounded-lg">
                      {course.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-black/40 backdrop-blur-md rounded-md text-white text-xs font-bold">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                      {course.rating}
                    </div>
                    <div className="text-xl font-black text-white">
                        ${course.price}
                    </div>
                  </div>
                </div>
                
                <div className="p-7 flex flex-col flex-grow">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-3 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-8 leading-relaxed">
                    {course.description}
                  </p>
                  
                  {/* Meta Details */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {activeTab === 'live' ? (
                      <>
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Commences</span>
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                             <Calendar className="w-3 h-3" /> {formatDate(course.startTime)}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Commitment</span>
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                             <Clock className="w-3 h-3" /> {course.duration}
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Duration</span>
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                             <Clock className="w-3 h-3" /> {course.duration}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Experience</span>
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                             <Layout className="w-3 h-3" /> {course.level}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  <Link 
                    to={activeTab === 'live' ? ROUTES.LIVE_COURSE_DETAILS(course.slug) : ROUTES.COURSE_DETAILS(course.slug)} 
                    className="mt-auto w-full py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-xs uppercase tracking-widest group-hover:bg-primary group-hover:text-white transition-all duration-300 flex items-center justify-center gap-2 border border-slate-100 dark:border-slate-700 group-hover:border-primary group-hover:shadow-lg group-hover:shadow-primary/20"
                  >
                    View Details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
            
            {/* The "View All" Experience */}
            <motion.div
              layout
              className="relative group"
            >
                <Link
                    to={activeTab === 'live' ? ROUTES.LIVE_COURSES : ROUTES.COURSES}
                    className="flex flex-col h-full items-center justify-center p-10 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-900 hover:border-primary transition-all duration-500 min-h-[450px]"
                >
                    <div className="w-20 h-20 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center mb-6 shadow-xl border border-slate-100 dark:border-slate-700 group-hover:scale-110 group-hover:bg-primary transition-all duration-500">
                        <ArrowRight className="w-8 h-8 text-slate-400 group-hover:text-white transition-colors" />
                    </div>

                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2 text-center">
                        Explore Full <br/> {activeTab === 'live' ? 'Live ' : ''}Catalog
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 text-center max-w-[200px]">
                        Over 100+ specialized tracks waiting for you.
                    </p>
                </Link>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCoursesSection;