import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Users, 
  Globe, 
  TrendingUp, 
  ArrowRight, 
  Award,
  BookOpen,
  MapPin
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';

const AboutUs = () => {

  const stats = [
    { label: "Learners", value: "10,000+", icon: <Users /> },
    { label: "Global Mentors", value: "20+", icon: <Globe /> },
    { label: "projects", value: "25+", icon: <BookOpen /> },
    { label: "Success Rate", value: "94.34%", icon: <TrendingUp /> },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-20 overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-8">
              <Target size={12} /> Our Manifesto
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-8 leading-none">
              Architects of <br />
              <span className="text-primary">Ambition.</span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-8">
              GradLeap wasn't born to be just another EdTech platform. We exist to bridge the widening gap between 
              <strong className="text-slate-900 dark:text-white"> academic theory</strong> and 
              <strong className="text-slate-900 dark:text-white"> professional reality</strong>.
            </p>
            <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              We believe in the power of live interaction, rigorous research, and mentorship that goes beyond textbooks. 
              We are building a global ecosystem where future leaders are forged.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-[2rem] overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
              alt="GradLeap Team" 
              className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex flex-col justify-end p-8">
              <div className="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-widest mb-2">
                <MapPin size={14} /> Dhaka • Global HQ
              </div>
              <div className="text-white text-3xl font-black tracking-tight">
                Built in Bangladesh. <br /> Impacting the World.
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- STATS STRIP --- */}
      <section className="border-y border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-900/30 mb-32">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center md:text-left"
              >
                <div className="text-primary mb-4 flex justify-center md:justify-start">
                  {React.cloneElement(stat.icon as React.ReactElement, { size: 32 })}
                </div>
                <div className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- OUR PHILOSOPHY --- */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs mb-6">
            <Award size={14} /> The GradLeap Way
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter mb-12">
            We don't sell courses. <br />
            We engineer <span className="text-primary">outcomes.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Live & Recorded",
              desc: "Passive learning is dead. Our programs are synchronous, demanding active participation, debate, and real-time problem solving."
            },
            {
              title: "Research First",
              desc: "We believe research skills are the currency of the future. We teach you how to think, analyze, and publish like a scholar."
            },
            {
              title: "Community Capital",
              desc: "You don't just join a class; you join a network. Our alumni work at top global firms and universities."
            }
          ].map((item, i) => (
            <div key={i} className="p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-primary/30 transition-colors group">
              <div className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform font-black text-lg">
                0{i + 1}
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tight">{item.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-slate-900 dark:bg-primary rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
          {/* Abstract Background Shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8">
              Ready to define <br /> your <span className="text-white/50">legacy?</span>
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto font-medium">
              Join the next cohort of GradLeap scholars. The application window is currently open.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link to={ROUTES.COURSES} className="px-8 py-4 bg-white text-slate-900 rounded-full font-black uppercase text-xs tracking-widest hover:bg-slate-200 transition-colors">
                Explore Programs
              </Link>
              <Link to={ROUTES.CONSULTANCY} className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-black uppercase text-xs tracking-widest hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                Contact Us <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;