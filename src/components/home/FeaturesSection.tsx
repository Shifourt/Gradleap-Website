import React from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <Code className="w-6 h-6" />,
    title: 'Practical Coding',
    desc: 'Stop watching tutorials and start building. Our curriculum is built around real-world tech stacks like React, Django, and Cloud Architecture.',
    details: ['Project-based learning', 'Code reviews', 'Industry workflows'],
    color: 'from-blue-500 to-cyan-400'
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: 'Study Abroad Support',
    desc: 'Navigate the complex landscape of international education. From SOP drafting to visa interview prep, we hold your hand throughout.',
    details: ['SOP/LOR Guidance', 'University Shortlisting', 'Visa Mock Interviews'],
    color: 'from-purple-500 to-indigo-500'
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Research Opportunities',
    desc: 'Academic excellence meets practical research. Collaborate with PhD mentors to publish papers in international journals.',
    details: ['Literature Reviews', 'Journal Submission', 'Expert Mentorship'],
    color: 'from-emerald-500 to-teal-400'
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* LEFT SIDE: Sticky Header */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-4">
                The GradLeap Advantage
              </h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
                Bridging the gap between <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Theory & Reality</span>
              </h3>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                We don't just teach; we prepare. Our three-pronged approach ensures you're ready for industry, academia, or global education.
              </p>
              
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Join 10,000+ students already leaping ahead.</p>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Interactive Feature Walkthrough */}
          <div className="lg:w-2/3 space-y-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ height: 0 }}
                        whileInView={{ height: '100%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className={`w-full bg-gradient-to-b ${feature.color}`} 
                    />
                </div>

                <div className="pl-8 py-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    {feature.icon}
                  </div>
                  
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3">
                    {feature.title}
                    <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                  </h4>
                  
                  <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 max-w-xl">
                    {feature.desc}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {feature.details.map((detail) => (
                      <span 
                        key={detail} 
                        className="px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;