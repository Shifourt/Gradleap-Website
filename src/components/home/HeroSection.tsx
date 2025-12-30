import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ROUTES } from '../../routes/routes';
import FloatingCode from '../FloatingCode';
import FloatingParticles from '../FloatingParticles'; // Import the new component

const HeroSection = () => {
  // Parallax effect for the background elements
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-32 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      
      {/* 1. TECHY BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 z-0">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        {/* --- LEFT SIDE: Floating Particles --- */}
        <FloatingParticles />

        {/* --- RIGHT SIDE: Code Snippet --- */}
        <FloatingCode />

        {/* Floating Neon Orbs */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-20 right-[10%] w-72 h-72 bg-primary/30 rounded-full blur-[120px] mix-blend-screen animate-pulse" 
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-10 left-[5%] w-96 h-96 bg-secondary/20 rounded-full blur-[120px] mix-blend-screen" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* 2. CHIP ANIMATION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/10 dark:bg-slate-900 border border-primary/20 text-primary text-sm font-medium mb-8 backdrop-blur-md shadow-xl">
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              Next-Gen Learning Platform
            </span>
          </motion.div>

          {/* 3. STAGGERED TEXT REVEAL */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-7xl lg:text-8xl font-black text-slate-900 dark:text-slate-100 mb-8 tracking-tight"
          >
            Leap into the future <br /> 
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-500 to-secondary animate-gradient-x">
                with GradLeap
              </span>
              {/* Underline Decorative Element */}
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute -bottom-2 left-0 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full"
              />
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Unlock your potential with industry-leading courses in 
            <span className="text-slate-900 dark:text-white font-semibold italic ml-1">Software Engineering, Data Science, and Research.</span>
          </motion.p>

          {/* 4. INTERACTIVE BUTTONS */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-6"
          >
            <Link 
              to={ROUTES.COURSES} 
              className="group relative px-10 py-5 bg-primary text-white rounded-2xl font-bold flex items-center gap-3 overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(var(--primary-rgb),0.4)]"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
              Explore Courses 
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link 
              to={ROUTES.CONSULTANCY} 
              className="px-10 py-5 border-2 border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all backdrop-blur-sm"
            >
              Book Consultation
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;