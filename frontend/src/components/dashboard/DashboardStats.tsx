// src/components/dashboard/DashboardStats.tsx
import { BookOpen, Video, Book } from "lucide-react";

interface DashboardStatsProps {
  recordedCount: number;
  liveCount: number;
  ebookCount: number;
}

const DashboardStats = ({ recordedCount, liveCount, ebookCount }: DashboardStatsProps) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
      <StatCard icon={<BookOpen className="text-primary" size={20} />} count={recordedCount} label="Recorded" />
      <StatCard icon={<Video className="text-rose-500" size={20} />} count={liveCount} label="Live" />
      <StatCard icon={<Book className="text-amber-500" size={20} />} count={ebookCount} label="E-Books" />
    </div>
  );
};

const StatCard = ({ icon, count, label }: any) => (
  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl text-center shadow-sm">
    <div className="flex justify-center mb-2">{icon}</div>
    <p className="text-2xl font-black dark:text-white">{count}</p>
    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{label}</p>
  </div>
);

export default DashboardStats;