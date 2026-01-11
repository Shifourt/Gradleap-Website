import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, X, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  id: string;
  message: string;
  type: ToastType;
  onClose: (id: string) => void;
}

const Toast: React.FC<ToastProps> = ({ id, message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 5000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  const icons = {
    success: <CheckCircle2 className="text-emerald-500" size={20} />,
    error: <AlertCircle className="text-rose-500" size={20} />,
    info: <Info className="text-primary" size={20} />,
  };

  const styles = {
    success: "border-emerald-500/20 bg-emerald-50/90 dark:bg-emerald-950/30",
    error: "border-rose-500/20 bg-rose-50/90 dark:bg-rose-950/30",
    info: "border-primary/20 bg-primary/5 dark:bg-primary/10",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
      className={`flex items-center gap-4 p-4 min-w-[320px] max-w-md rounded-2xl border backdrop-blur-xl shadow-2xl ${styles[type]}`}
    >
      <div className="shrink-0">{icons[type]}</div>
      <div className="flex-1">
        <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-0.5">
          {type === 'success' ? 'Confirmed' : type === 'error' ? 'System Error' : 'Update'}
        </p>
        <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
          {message}
        </p>
      </div>
      <button 
        onClick={() => onClose(id)}
        className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"
      >
        <X size={16} className="text-slate-400" />
      </button>

      {/* Progress Bar */}
      <motion.div 
        initial={{ width: "100%" }}
        animate={{ width: "0%" }}
        transition={{ duration: 5, ease: "linear" }}
        className={`absolute bottom-0 left-0 h-1 rounded-full ${type === 'success' ? 'bg-emerald-500' : type === 'error' ? 'bg-rose-500' : 'bg-primary'}`}
      />
    </motion.div>
  );
};

export default Toast;