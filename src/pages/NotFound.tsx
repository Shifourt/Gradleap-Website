import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Ghost, Search } from "lucide-react";

const NotFound = () => {
  return (
    <div className="relative min-h-screen bg-white dark:bg-[#020617] flex items-center justify-center overflow-hidden px-6">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3] 
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2] 
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" 
        />
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        
        {/* Floating 404 Text */}
        <div className="relative inline-block">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[12rem] md:text-[18rem] font-black leading-none tracking-tighter text-slate-100 dark:text-slate-900 select-none"
          >
            404
          </motion.h1>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
            Lost in the <span className="text-primary">Strategy.</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg mb-12 max-w-md mx-auto leading-relaxed">
            The page you are looking for has been repositioned or doesn't exist in our current roadmap.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-bold text-sm tracking-widest uppercase shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all"
              >
                <Home size={18} />
                Back to Home
              </motion.button>
            </Link>
            
            <button 
              onClick={() => window.history.back()}
              className="flex items-center gap-2 px-8 py-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl font-bold text-sm tracking-widest uppercase hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            >
              <ArrowLeft size={18} />
              Previous Page
            </button>
          </div>
        </motion.div>

        {/* Search Suggestion */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="pt-10 border-t border-slate-100 dark:border-slate-800/50"
        >
          <p className="text-slate-400 text-xs uppercase tracking-[0.3em] font-bold mb-6">
            Or try searching for a service
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['CV Design', 'Branding', 'LinkedIn', 'Coaching'].map((tag) => (
              <span 
                key={tag}
                className="px-4 py-2 rounded-full bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 text-xs font-semibold border border-slate-200 dark:border-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Ghostly Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full overflow-hidden pointer-events-none opacity-20">
         <div className="absolute top-[20%] left-[10%] animate-pulse"><Search size={40} className="text-slate-300 dark:text-slate-700" /></div>
         <div className="absolute bottom-[20%] right-[15%] animate-bounce"><Ghost size={32} className="text-slate-300 dark:text-slate-700" /></div>
      </div>
    </div>
  );
};

export default NotFound;