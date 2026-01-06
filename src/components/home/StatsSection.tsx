import React from 'react';
import { motion } from 'framer-motion';
import { Users, GraduationCap, BookOpen, TrendingUp } from 'lucide-react';

const stats = [
  { label: 'Active Students', value: '10k+', icon: Users, color: 'text-blue-500' },
  { label: 'Expert Instructors', value: '50+', icon: GraduationCap, color: 'text-purple-500' },
  { label: 'Courses', value: '120+', icon: BookOpen, color: 'text-emerald-500' },
  { label: 'Success Rate', value: '95%', icon: TrendingUp, color: 'text-amber-500' },
];

const StatsSection = () => {
  return (
    <section className="relative py-20 overflow-hidden bg-white dark:bg-slate-950">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                ease: "easeOut" 
              }}
              whileHover={{ y: -5 }}
              className="relative group p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-900 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Icon Circle */}
              <div className={`w-12 h-12 rounded-2xl mb-4 flex items-center justify-center bg-white dark:bg-slate-800 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>

              {/* Text Content */}
              <div className="space-y-1">
                <motion.div 
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: index * 0.1 + 0.3 }}
                  className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight"
                >
                  {stat.value}
                </motion.div>
                <div className="text-xs lg:text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>

              {/* Suble hover indicator */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-primary rounded-full group-hover:w-1/3 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
    </section>
  );
};

export default StatsSection;