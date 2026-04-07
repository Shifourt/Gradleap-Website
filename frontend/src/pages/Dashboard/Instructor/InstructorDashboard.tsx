import React from "react";
import { Users, Presentation, Calendar, ArrowRight, Video } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const InstructorDashboard = () => {
  const { user } = useAuth();

  const stats = [
    { label: "Active Batches", value: "4", icon: Presentation, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Total Students", value: "128", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Next Session", value: "Today, 8 PM", icon: Calendar, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white">Instructor Overview 👨‍🏫</h1>
          <p className="text-slate-500 font-medium">Manage your batches and monitor student performance.</p>
        </div>
        <div className="flex gap-2">
           <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-xs shadow-lg shadow-blue-600/20 hover:scale-105 transition-all flex items-center gap-2">
             <Video size={14} /> Start Next Session
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
               <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                  <stat.icon size={20} />
               </div>
            </div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{stat.label}</h4>
            <div className="text-3xl font-black text-slate-900 dark:text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Batches Preview */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-black dark:text-white uppercase tracking-tighter">My Active Batches</h3>
            <Link to="/dashboard/teaching/batches" className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="space-y-4">
             {[1, 2].map((_, i) => (
                <div key={i} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-900 gap-4">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                         <Presentation size={24} />
                      </div>
                      <div>
                         <h4 className="font-bold text-sm dark:text-white">Applied AI Masterclass</h4>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Batch #2024-A (Live)</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-4">
                      <div className="text-right">
                         <div className="text-[10px] font-bold text-slate-500 uppercase">Students</div>
                         <div className="text-sm font-black dark:text-white">64 active</div>
                      </div>
                      <button className="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors">
                         <ArrowRight size={16} className="text-slate-400" />
                      </button>
                   </div>
                </div>
             ))}
          </div>
        </div>

        {/* Quick Help / Updates */}
        <div className="bg-slate-900 dark:bg-blue-600 p-8 rounded-[2.5rem] text-white shadow-2xl flex flex-col justify-between">
           <div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                 <Users size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-black mb-4 leading-tight">Need help with student management?</h3>
              <p className="text-white/70 font-medium text-sm mb-8 leading-relaxed">Check our instructor guide for best practices on managing student attendance and assignments effectively.</p>
           </div>
           <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-xl w-fit">
              Read Guide
           </button>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
