import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';
import { Rocket, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-white dark:bg-slate-950">
      {/* 1. ANIMATED AMBIENT BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3] 
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            opacity: [0.2, 0.4, 0.2] 
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -left-[10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]" 
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative group"
        >
          {/* 2. THE MAIN CARD (Glassmorphism + Mesh Gradient) */}
          <div className="relative overflow-hidden bg-slate-900 dark:bg-slate-900/40 border border-white/10 backdrop-blur-3xl rounded-[3rem] p-10 md:p-20 text-center shadow-[0_40px_100px_rgba(0,0,0,0.4)]">
            
            {/* Floating Decorative Icons */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-10 left-10 hidden lg:block p-3 bg-white/5 rounded-2xl border border-white/10"
            >
              <Zap className="text-yellow-400 w-6 h-6" />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }} 
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute bottom-10 right-10 hidden lg:block p-3 bg-white/5 rounded-2xl border border-white/10"
            >
              <ShieldCheck className="text-emerald-400 w-6 h-6" />
            </motion.div>

            {/* Content Container */}
            <div className="relative z-10">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 text-primary-foreground text-xs font-black uppercase tracking-[0.2em] mb-8 border border-primary/20"
              >
                <Rocket size={14} className="animate-bounce" /> Limited Slots for 2026
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
                Your future self will <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-primary to-purple-400">thank you for this.</span>
              </h2>

              <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                Join <span className="text-white font-bold">10k+ achievers</span> who bypassed the traditional struggle. Get the skills, the CV, and the global edge today.
              </p>

              {/* 3. BUTTONS (Refined Interactions) */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                <Link
                  to={ROUTES.REGISTER}
                  className="group relative w-full sm:w-auto px-10 py-5 bg-white text-slate-950 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-all duration-300 overflow-hidden shadow-xl shadow-white/5 hover:shadow-primary/40"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Join for Free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>

                <Link
                  to={ROUTES.CAREER_SUPPORT}
                  className="w-full sm:w-auto px-10 py-5 bg-transparent border-2 border-slate-700 hover:border-slate-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300"
                >
                  Explore Services
                </Link>
              </div>

              {/* Social Proof Text */}
              <div className="mt-12 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Trusted by students from</p>
                 <div className="flex flex-wrap justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Replace with your partner logos if you have them */}
                    <span className="text-white font-black text-lg italic">IIT</span>
                    <span className="text-white font-black text-lg italic">MIT</span>
                    <span className="text-white font-black text-lg italic">GOOGLE</span>
                    <span className="text-white font-black text-lg italic">META</span>
                 </div>
              </div>
            </div>

            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-purple-500/10 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;