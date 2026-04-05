import React, { useState, useEffect } from 'react';
import api from '@/src/api/axios';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { TrendingUp, Activity, BarChart3, PieChart as PieChartIcon } from 'lucide-react';

interface DashboardChartsProps {
  recordedCount: number;
  liveCount: number;
  ebookCount: number;
  enrollments: any[];
}

const DashboardCharts: React.FC<DashboardChartsProps> = ({ 
  recordedCount, liveCount, ebookCount, enrollments 
}) => {
  
  const [activityData, setActivityData] = useState<any[]>([]);
  const [loadingActivity, setLoadingActivity] = useState(true);

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const res = await api.get('/study-activity/') as any;
        setActivityData(Array.isArray(res) ? res : []);
      } catch (err) {
        console.error("Failed to fetch activity:", err);
        setActivityData([]);
      } finally {
        setLoadingActivity(false);
      }
    };
    fetchActivity();
  }, []);

  const distributionData = [
    { name: 'Recorded', value: recordedCount, color: '#3b82f6' }, // blue-500
    { name: 'Live', value: liveCount, color: '#f43f5e' }, // rose-500
    { name: 'E-Books', value: ebookCount, color: '#f59e0b' }, // amber-500
  ].filter(i => i.value > 0);

  // Derived Stat: Average Progress
  const avgProgress = enrollments.length > 0 
    ? Math.round(enrollments.reduce((acc, curr) => acc + (curr.progress_percentage || 0), 0) / enrollments.length)
    : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
      
      {/* LEFT: Learning Activity Chart */}
      <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] dark:text-white flex items-center gap-2">
              <TrendingUp className="text-primary" size={16} /> 
              Learning Activity
            </h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">
              Lessons Completed (Last 7 Days)
            </p>
          </div>
          <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-black text-slate-600 dark:text-slate-300">
            {avgProgress}% Avg Progress
          </div>
        </div>

        <div className="h-64 w-full flex items-center justify-center">
          {loadingActivity ? (
            <div className="animate-pulse flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full" />
              <div className="h-2 w-20 bg-slate-100 dark:bg-slate-800 rounded-full" />
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorLessons" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em'}} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} 
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', 
                  padding: '12px', background: 'rgba(255,255,255,0.95)', fontSize: '10px', fontWeight: 900
                }} 
              />
                <Area 
                  type="monotone" 
                  dataKey="lessons" 
                  stroke="#3b82f6" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorLessons)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* RIGHT: Distribution Pie Chart */}
      <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col">
        <h3 className="text-sm font-black uppercase tracking-[0.2em] dark:text-white mb-8 flex items-center gap-2">
          <PieChartIcon size={16} className="text-rose-500" />
          Course Mix
        </h3>
        
        <div className="h-48 w-full relative flex-1">
          {distributionData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                  animationDuration={1500}
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ 
                    borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', 
                    padding: '8px 12px', background: '#fff', fontSize: '10px', fontWeight: 900
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center">
               <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest text-center">No Enrollments Yet</p>
            </div>
          )}
          {distributionData.length > 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mb-2">
              <span className="text-xl font-black dark:text-white leading-none">{recordedCount + liveCount}</span>
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-500 mt-1">Items</span>
            </div>
          )}
        </div>

        {/* Custom Legend */}
        <div className="mt-4 flex flex-col gap-3">
          {distributionData.map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{item.name}</span>
              </div>
              <span className="text-xs font-black dark:text-white">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default DashboardCharts;
