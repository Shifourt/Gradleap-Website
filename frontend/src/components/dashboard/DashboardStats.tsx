import { useEffect, useState } from "react";
import { m, useSpring, useTransform, animate } from "framer-motion";
import { BookOpen, Video, Book } from "lucide-react";

interface DashboardStatsProps {
  recordedCount: number;
  liveCount: number;
  ebookCount: number;
}

const DashboardStats = ({ recordedCount, liveCount, ebookCount }: DashboardStatsProps) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
      <StatCard icon={<BookOpen className="text-primary" size={24} />} count={recordedCount} label="Recorded" />
      <StatCard icon={<Video className="text-rose-500" size={24} />} count={liveCount} label="Live" />
      <StatCard icon={<Book className="text-amber-500" size={24} />} count={ebookCount} label="E-Books" />
    </div>
  );
};

const Counter = ({ value }: { value: number }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.floor(latest))
    });
    return () => controls.stop();
  }, [value]);

  return <span>{displayValue}</span>;
};

const StatCard = ({ icon, count, label }: any) => (
  <m.div 
    whileHover={{ y: -5, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-[2rem] text-center shadow-sm transition-shadow"
  >
    <div className="flex justify-center mb-4 bg-slate-50 dark:bg-slate-800 w-12 h-12 items-center mx-auto rounded-2xl">{icon}</div>
    <p className="text-4xl font-black dark:text-white mb-1">
      <Counter value={count} />
    </p>
    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{label}</p>
  </m.div>
);

export default DashboardStats;