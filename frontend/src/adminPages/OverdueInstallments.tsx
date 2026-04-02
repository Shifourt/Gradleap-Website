import React, { useEffect, useState } from 'react';
import { getOverdueInstallments } from '../api/adminService';
import { AdminInstallmentSchedule } from '../utils/adminTypes';
import { 
  AlertCircle, 
  Calendar, 
  User, 
  BookOpen, 
  Search,
  Loader2,
  DollarSign
} from 'lucide-react';
import { formatDate } from '../utils/format';

export const OverdueInstallments = () => {
  const [installments, setInstallments] = useState<AdminInstallmentSchedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchOverdue();
  }, []);

  const fetchOverdue = async () => {
    setLoading(true);
    try {
      console.log("--- DEBUG: FETCHING OVERDUE INSTALLMENTS ---");
      const data = await getOverdueInstallments();
      console.log("--- DEBUG: OVERDUE RECEIVED ---", data);
      setInstallments(data);
    } catch (error) {
      console.error("Failed to fetch overdue installments", error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = installments.filter(inst => {
    const studentName = inst.student_name || inst.enrollment_user_name || '';
    const courseTitle = inst.course_title || inst.enrollment_course_title || '';
    return studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           courseTitle.toLowerCase().includes(searchTerm.toLowerCase());
  });

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Installment Schedules</h1>
          <p className="text-sm text-slate-500">Track and manage students with pending and overdue payments.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by student or course..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold uppercase tracking-wider">
            <AlertCircle size={14} /> {installments.length} Total Pending
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Student</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Course</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Due Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((inst) => {
                const dueDate = new Date(inst.due_date);
                const diffDays = Math.floor((new Date().getTime() - dueDate.getTime()) / (1000 * 3600 * 24));

                return (
                  <tr key={inst.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                          <User size={14} className="text-slate-500" />
                        </div>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white truncate max-w-[150px]">
                          {inst.student_name || inst.enrollment_user_name || 'Unknown Student'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <BookOpen size={14} className="text-blue-500" />
                        <span className="text-sm text-slate-600 dark:text-slate-400 truncate max-w-[200px]">
                          {inst.course_title || inst.enrollment_course_title || 'Unknown Course'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">
                      ৳{Number(inst.amount).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Calendar size={12} />
                        {formatDate(dueDate)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase ring-1 ${
                        diffDays > 30 
                          ? 'bg-rose-500/10 text-rose-500 ring-rose-500/20' 
                          : diffDays > 0 
                            ? 'bg-orange-500/10 text-orange-500 ring-orange-500/20'
                            : diffDays === 0
                              ? 'bg-amber-500/10 text-amber-500 ring-amber-500/20'
                              : 'bg-emerald-500/10 text-emerald-500 ring-emerald-500/20'
                      }`}>
                        {diffDays > 0 ? `${diffDays} Days Overdue` : diffDays === 0 ? 'Due Today' : `Due in ${Math.abs(diffDays)} Days`}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <DollarSign size={40} className="text-slate-200 dark:text-slate-800" />
                      <p className="text-slate-400 font-medium">No overdue installments found.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
