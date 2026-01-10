import React from "react";
import { motion } from "framer-motion";
import { Hammer, MoveLeft, Terminal, Layout, Cpu } from "lucide-react";
import { useNavigate } from "react-router-dom";

const UnderDevelopment: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 overflow-hidden relative">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-2xl w-full text-center relative z-10">
        
        {/* Animated Icon Header */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl mb-8 relative"
        >
          <Hammer className="text-primary animate-bounce" size={40} />
          <motion.div 
             animate={{ rotate: 360 }}
             transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
             className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg"
          >
            <Cpu size={14} />
          </motion.div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-6">
            Module Under <br />
            <span className="text-primary">Construction</span>
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 font-medium mb-10 max-w-md mx-auto leading-relaxed">
            We're currently polishing this feature to ensure the best experience. Check back soon for something amazing!
          </p>
        </motion.div>

        {/* Status Board */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          {[
            { icon: <Layout size={18} />, label: "UI Design", status: "100%" },
            { icon: <Terminal size={18} />, label: "Backend", status: "85%" },
            { icon: <Cpu size={18} />, label: "Testing", status: "20%" },
          ].map((item, i) => (
            <div key={i} className="bg-white dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 backdrop-blur-sm">
              <div className="text-primary mb-2 flex justify-center">{item.icon}</div>
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{item.label}</div>
              <div className="text-slate-900 dark:text-white font-bold">{item.status}</div>
            </div>
          ))}
        </motion.div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all"
        >
          <MoveLeft size={16} /> Go Back Home
        </motion.button>

      </div>
    </div>
  );
};

export default UnderDevelopment;