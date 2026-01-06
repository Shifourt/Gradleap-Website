import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2, PlayCircle } from 'lucide-react';
import { ROUTES } from '../../routes/routes';
import FloatingCode from '../FloatingCode';
import FloatingParticles from '../FloatingParticles';

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="relative min-h-[95vh] flex items-center pt-24 pb-32 bg-slate-50 dark:bg-slate-950 overflow-hidden selection:bg-primary/20 selection:text-primary">
      
      {/* 1. ADVANCED BACKGROUND */}
      <div className="absolute inset-0 z-0">
        {/* Spotlight Effect - Draws eye to center */}
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-50 pointer-events-none" />
        
        {/* Animated Grid with fading mask */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <FloatingParticles />
        <FloatingCode />

        {/* Ambient Orbs (Refined) */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-[20%] right-[5%] w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" 
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-10 left-[10%] w-72 h-72 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          
          {/* 2. REFINED PILL (Glassmorphism) */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold backdrop-blur-md shadow-sm hover:shadow-md transition-all cursor-default">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              v2.0 Now Live: Interactive Python Labs
            </span>
          </motion.div>

          {/* 3. HEADLINE (Tighter, bigger, better gradient) */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-8"
          >
            Master the code. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-600 dark:from-blue-400 dark:via-purple-400 dark:to-indigo-400">
              Build the future.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            GradLeap bridges the gap between theory and industry. Join a community of researchers and engineers building the next generation of tech.
          </motion.p>

          {/* 4. HIGH CONVERSION BUTTONS */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link 
              to={ROUTES.LIVE_COURSES} 
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-semibold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-900/20"
            >
              Start Learning
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link 
              to={ROUTES.CONSULTANCY} 
              className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
            >
              <PlayCircle className="w-4 h-4" />
              Free Consultation
            </Link>
          </motion.div>

          {/* 5. SOCIAL PROOF (New Addition) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 flex items-center gap-4 text-sm text-slate-500 font-medium"
          >
            <div className="flex -space-x-3">
               {/* Placeholders for avatars - use real images if available */}
               {[1,2,3,4].map(i => (
                 <div key={i} className={`w-8 h-8 rounded-full border-2 border-white dark:border-slate-950 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[10px]`}>
                   U{i}
                 </div>
               ))}
            </div>
            <div className="flex items-center gap-1">
              <div className="flex text-amber-400">
                {[1,2,3,4,5].map(i => <Sparkles key={i} className="w-3 h-3 fill-current" />)}
              </div>
              <span className="text-slate-400">from 1,000+ Students</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;