import React from 'react';

export const InfoRow = ({ icon: Icon, label, value }: any) => (
  <div className="flex items-start gap-4 group">
    <div className="mt-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-primary transition-colors">
      <Icon size={14} />
    </div>
    <div>
      <p className="text-[9px] text-slate-400 uppercase tracking-widest font-black mb-0.5">{label}</p>
      <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{value || 'Not Provided'}</p>
    </div>
  </div>
);

export const StatCard = ({ icon: Icon, value, label, color, bg }: any) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] flex flex-col items-center justify-center border border-slate-100 dark:border-slate-800 shadow-sm">
    <div className={`w-12 h-12 rounded-2xl ${bg} ${color} flex items-center justify-center mb-3`}>
      <Icon size={20} />
    </div>
    <span className="text-2xl font-black dark:text-white tracking-tighter">{value}</span>
    <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">{label}</span>
  </div>
);

export const InputField = ({ label, value, onChange }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">{label}</label>
    <input 
      type="text" 
      value={value} 
      onChange={e => onChange(e.target.value)}
      className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary dark:text-white text-sm font-bold"
    />
  </div>
);