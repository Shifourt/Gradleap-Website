import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Mail, MoreVertical } from "lucide-react";
import { instructorService } from "../../../api/instructorService";
import { Enrollment, Batch } from "../../../utils/adminTypes";
import { useNotification } from "../../../components/NotificationContext";
import { useManagementFilter } from "../../../hooks/management/useManagementFilter";

const StudentManagement = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryBatchId = searchParams.get("batch");
  
  const { showNotification } = useNotification();
  const [students, setStudents] = React.useState<Enrollment[]>([]);
  const [batches, setBatches] = React.useState<Batch[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedBatchId, setSelectedBatchId] = React.useState<string>(queryBatchId || "ALL");
  const [searchTerm, setSearchTerm] = React.useState("");

  React.useEffect(() => {
    if (queryBatchId) {
      setSelectedBatchId(queryBatchId);
    }
  }, [queryBatchId]);

  React.useEffect(() => {
    fetchInitialData();
  }, []);

  React.useEffect(() => {
    fetchStudents();
    // Update URL if selectedBatchId changes manually
    if (selectedBatchId === "ALL") {
      searchParams.delete("batch");
    } else {
      searchParams.set("batch", selectedBatchId);
    }
    setSearchParams(searchParams);
  }, [selectedBatchId]);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const assignedBatches = await instructorService.getAssignedBatches();
      setBatches(assignedBatches);
    } catch (error) {
      console.error("Error fetching batches:", error);
      showNotification("Failed to load batches", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await instructorService.getStudents(selectedBatchId === "ALL" ? undefined : selectedBatchId);
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
      showNotification("Failed to load students", "error");
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = useManagementFilter(
    students,
    searchTerm,
    ['student_name', 'student_email']
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white">Student Hub 👥</h1>
          <p className="text-slate-500 font-medium">Monitor engagement and progress for all students in your batches.</p>
        </div>
        <div className="flex gap-2">
           <button className="px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-xs shadow-lg shadow-slate-900/20 hover:scale-105 transition-all flex items-center gap-2">
             <Mail size={14} /> Batch Announcement
           </button>
        </div>
      </div>

      {/* Roster Controls */}
      <div className="bg-slate-100/50 dark:bg-slate-900/50 p-6 rounded-[2.5rem] border border-slate-100/50 dark:border-slate-800/50">
        <div className="flex flex-col md:flex-row gap-4 items-center">
           <div className="relative flex-grow w-full">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
               <input 
                type="text" 
                placeholder="Search by student name or email..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-3xl text-xs font-bold outline-none focus:ring-2 ring-blue-500/20 shadow-sm"
              />
           </div>
           <div className="flex gap-3 w-full md:w-auto">
              <select 
                value={selectedBatchId}
                onChange={(e) => setSelectedBatchId(e.target.value)}
                className="flex items-center gap-2 px-6 py-4 bg-white dark:bg-slate-950 rounded-3xl border border-slate-100 dark:border-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:border-blue-500 transition-all outline-none"
              >
                 <option value="ALL">All Assigned Batches</option>
                 {batches.map(batch => (
                   <option key={batch.id} value={batch.id}>{batch.batch_name || batch.name}</option>
                 ))}
              </select>
           </div>
        </div>
      </div>

      {/* Student List Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-50 dark:border-slate-800/50">
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Student Info</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Batch Assignment</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Learning Progress</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Status</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/30">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-slate-400 font-bold animate-pulse">
                    Updating student records...
                  </td>
                </tr>
              ) : filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                 <tr key={student.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="px-6 py-6">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-black text-xs">
                             {student.student_name.charAt(0)}
                          </div>
                          <div>
                             <h4 className="font-bold text-sm dark:text-white leading-none mb-1">{student.student_name}</h4>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{student.student_email}</p>
                          </div>
                       </div>
                    </td>
                    <td className="px-6 py-6">
                       <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-[10px] font-black dark:text-slate-300 tracking-tight">
                         {student.batch_name || (student.batch as any)?.batch_name || 'Individual Course'}
                       </span>
                    </td>
                    <td className="px-6 py-6">
                       <div className="max-w-[120px]">
                          <div className="flex justify-between items-center mb-2">
                             <span className="text-[10px] font-black text-slate-400 uppercase">{student.progress_percentage || 0}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                             <div className={`h-full ${(student.progress_percentage || 0) > 80 ? 'bg-emerald-500' : 'bg-blue-600'} rounded-full`} style={{ width: `${student.progress_percentage || 0}%` }} />
                          </div>
                       </div>
                    </td>
                    <td className="px-6 py-6 text-center">
                       <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border
                          ${student.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20' : 
                            'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:border-slate-700'}`}>
                          {student.status}
                       </span>
                    </td>
                    <td className="px-6 py-6 text-right">
                       <div className="flex justify-end gap-2">
                          <a href={`mailto:${student.student_email}`} title="Email Student" className="p-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-xl transition-all">
                             <Mail size={16} />
                          </a>
                          <button className="p-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-xl transition-all">
                             <MoreVertical size={16} />
                          </button>
                       </div>
                    </td>
                 </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-slate-400 font-bold">
                    No students found for the selected batch.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-6 border-t border-slate-50 dark:border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Showing 1 to 4 of 128 students</p>
           <div className="flex gap-2">
              <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest disabled:opacity-50">Prev</button>
              <button className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest">Next</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default StudentManagement;
