import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Calendar, Zap, Star } from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';
import NavLogo from '../components/navbar/NavLogo';

const Consultation: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950 py-20 px-6 relative overflow-hidden">
      
      {/* --- Brand Background Decor --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_10%,#3b82f615_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="w-full max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* --- Left Column: Value Prop --- */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <NavLogo />
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Admissions 2026</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white leading-[0.95] tracking-tighter">
              Your future, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                Mapped out.
              </span>
            </h1>

            <p className="text-lg text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-md">
              Speak to our certified education counsellors and build your personalized
              roadmap for studying abroad. No hidden charges, just pure guidance.
            </p>

            {/* Benefit List */}
            <div className="space-y-4 pt-4">
              {[
                { icon: ShieldCheck, text: "Certified Global Mentors", color: "text-emerald-500" },
                { icon: Calendar, text: "30-Min Personalized Strategy", color: "text-blue-500" },
                { icon: Zap, text: "Instant Profile Evaluation", color: "text-amber-500" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center ${item.color}`}>
                    <item.icon size={14} />
                  </div>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-tight">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* --- Right Column: The Form Card --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            {/* Glow effect behind card */}
            <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full -z-10 opacity-30" />
            
            <div className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] dark:shadow-none">
              <div className="mb-8">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Secure Your Slot</h2>
                <p className="text-slate-400 text-sm font-medium">Free of cost. Limited slots available for Jan intake.</p>
              </div>
              
              <ConsultationForm />
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Consultation;