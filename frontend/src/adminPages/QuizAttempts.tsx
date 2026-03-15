import React, { useState, useEffect } from 'react';
import { getAdminQuizAttempts, deleteAdminQuizAttempt } from '../api/adminService';
import { QuizAttempt } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { ClipboardCheck, User, Clock, Award, Trash2 } from 'lucide-react';

const mockAttempts: QuizAttempt[] = [
  { id: 'ATT-001', student: 'Rahat Islam', quiz: 'React Fundamentals', score: 85, timeTaken: '12m 30s', date: '2024-03-08' },
  { id: 'ATT-002', student: 'Nusrat Jahan', quiz: 'Python Basics', score: 92, timeTaken: '15m 45s', date: '2024-03-08' },
  { id: 'ATT-003', student: 'Tanvir Ahmed', quiz: 'UI Design Principles', score: 78, timeTaken: '20m 00s', date: '2024-03-07' },
  { id: 'ATT-004', student: 'Sadia Afrin', quiz: 'React Fundamentals', score: 65, timeTaken: '18m 20s', date: '2024-03-07' },
  { id: 'ATT-005', student: 'Kamrul Hasan', quiz: 'Data Science Intro', score: 88, timeTaken: '25m 10s', date: '2024-03-06' },
];

export const QuizAttempts = () => {
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);

  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedAttempt, setSelectedAttempt] = useState<QuizAttempt | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchAttempts = async () => {
    try {
      const data = await getAdminQuizAttempts();
      setAttempts(data);
    } catch (error) {
      console.error("Failed to fetch quiz attempts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttempts();
  }, []);

  const handleDeleteClick = (attempt: QuizAttempt) => {
    setSelectedAttempt(attempt);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedAttempt?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminQuizAttempt(selectedAttempt.id);
      setAttempts(attempts.filter(a => a.id !== selectedAttempt.id));
      setDeleteModalOpen(false);
    } catch (error) {
      console.error("Failed to delete quiz attempt:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <ManagementLayout
      title="Quiz Attempts"
      description="Monitor student performance across all assessments."
      searchPlaceholder="Search by student or quiz name..."
      filters={
        <select className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all">
          <option>All Quizzes</option>
          <option>React Fundamentals</option>
          <option>Python Basics</option>
        </select>
      }
    >
      <DataTable
        columns={[
          {
            header: 'Student',
            accessor: (item) => (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <span className="font-medium text-slate-900">{item.student}</span>
              </div>
            )
          },
          { header: 'Quiz Name', accessor: 'quiz' },
          {
            header: 'Score',
            accessor: (item) => (
              <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.score >= 80 ? 'bg-emerald-500' : item.score >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                    style={{ width: `${item.score}%` }}
                  ></div>
                </div>
                <span className="font-bold text-slate-900">{item.score}%</span>
              </div>
            )
          },
          {
            header: 'Time Taken',
            accessor: (item) => (
              <div className="flex items-center gap-2 text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                <span>{item.timeTaken}</span>
              </div>
            )
          },
          { header: 'Date', accessor: 'date' },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-1 justify-end">
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all text-xs font-bold uppercase tracking-wider">
                  Review
                </button>
                <button
                  onClick={() => handleDeleteClick(item as QuizAttempt)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : attempts}
      />
      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Quiz Attempt"
        description={`Are you sure you want to delete the attempt by ${selectedAttempt?.student} for ${selectedAttempt?.quiz}?`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
