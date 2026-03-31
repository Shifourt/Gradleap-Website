import React, { useState, useEffect } from 'react';
import { getAdminQuizAttempts, getAdminQuizAttemptDetail, deleteAdminQuizAttempt } from '../api/adminService';
import { QuizAttempt } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { AdminModal } from '../adminComponents/AdminModal';
import { User, Clock, Award, Trash2, CheckCircle2, XCircle, AlertCircle, Info } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

export const QuizAttempts = () => {
  const { showNotification } = useNotification();
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);

  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedAttempt, setSelectedAttempt] = useState<QuizAttempt | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [detailedAttempt, setDetailedAttempt] = useState<QuizAttempt | null>(null);
  const [reviewLoading, setReviewLoading] = useState(false);

  const fetchAttempts = async () => {
    try {
      const data = await getAdminQuizAttempts();
      setAttempts(data);
    } catch (error) {
      console.error("Failed to fetch quiz attempts:", error);
      showNotification("Failed to fetch attempts", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttempts();
  }, []);

  const handleReviewClick = async (attempt: QuizAttempt) => {
    setSelectedAttempt(attempt);
    setReviewModalOpen(true);
    setReviewLoading(true);
    try {
      const detail = await getAdminQuizAttemptDetail(attempt.id);
      setDetailedAttempt(detail);
    } catch (error) {
      console.error("Failed to fetch attempt details:", error);
      showNotification("Failed to load attempt details", "error");
    } finally {
      setReviewLoading(false);
    }
  };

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
      showNotification("Quiz attempt deleted successfully", "success");
    } catch (error) {
      console.error("Failed to delete quiz attempt:", error);
      showNotification("Failed to delete quiz attempt", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <ManagementLayout
      title="Quiz Attempts"
      description="Monitor student performance across all assessments."
      searchPlaceholder="Search by student or quiz name..."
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
                <button
                  onClick={() => handleReviewClick(item as QuizAttempt)}
                  className="px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-all text-xs font-bold uppercase tracking-wider"
                >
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

      {/* Review Modal */}
      <AdminModal
        isOpen={reviewModalOpen}
        onClose={() => {
          setReviewModalOpen(false);
          setDetailedAttempt(null);
        }}
        title={`Quiz Review: ${selectedAttempt?.student}`}
        maxWidth="max-w-3xl"
      >
        {reviewLoading ? (
          <div className="py-12 flex flex-col items-center justify-center gap-3">
            <div className="w-8 h-8 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
            <p className="text-sm font-medium text-slate-500">Loading attempt details...</p>
          </div>
        ) : detailedAttempt ? (
          <div className="space-y-8">
            {/* Summary Header */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="text-center p-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Score</p>
                <p className={`text-2xl font-black ${detailedAttempt.passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {detailedAttempt.score}%
                </p>
                <p className="text-[10px] font-medium text-slate-500">{detailedAttempt.earned_score} / {detailedAttempt.total_score} points</p>
              </div>
              <div className="text-center p-2 border-x border-slate-200">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
                <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${detailedAttempt.passed ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                  {detailedAttempt.passed ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                  {detailedAttempt.passed ? 'Passed' : 'Failed'}
                </div>
              </div>
              <div className="text-center p-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Time</p>
                <p className="text-lg font-bold text-slate-700">{detailedAttempt.timeTaken}</p>
                <p className="text-[10px] font-medium text-slate-500">{detailedAttempt.date}</p>
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                Question Analysis
              </h3>

              <div className="space-y-4">
                {detailedAttempt.answers?.map((answer, index) => (
                  <div
                    key={answer.id}
                    className={`p-5 rounded-2xl border ${answer.is_correct ? 'border-emerald-100 bg-emerald-50/10' : 'border-rose-100 bg-rose-50/10'} transition-all`}
                  >
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-600 shadow-sm">
                          {index + 1}
                        </span>
                        <p className="text-sm font-bold text-slate-900 leading-relaxed">
                          {answer.question_text}
                        </p>
                      </div>
                      <div className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${answer.is_correct ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                        {answer.is_correct ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                        {answer.earned_points} Pts
                      </div>
                    </div>

                    <div className="ml-9 space-y-3">
                      <div className="grid grid-cols-1 gap-2">
                        {answer.options.map((option, optIdx) => {
                          const isUserSelected = answer.user_answer.includes(option);
                          const isCorrectOption = answer.correct_answers.includes(option);

                          let optBg = 'bg-white border-slate-200';
                          let optText = 'text-slate-600';

                          if (isCorrectOption) {
                            optBg = 'bg-emerald-500 border-emerald-600';
                            optText = 'text-white';
                          } else if (isUserSelected && !isCorrectOption) {
                            optBg = 'bg-rose-500 border-rose-600';
                            optText = 'text-white';
                          }

                          return (
                            <div
                              key={optIdx}
                              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-sm font-medium ${optBg} ${optText} shadow-sm group transition-all`}
                            >
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${isCorrectOption || (isUserSelected && !isCorrectOption) ? 'border-white/50' : 'border-slate-200'}`}>
                                {isUserSelected && <div className={`w-1.5 h-1.5 rounded-full ${isCorrectOption || (isUserSelected && !isCorrectOption) ? 'bg-white' : 'bg-blue-500'}`} />}
                              </div>
                              <span className="flex-1">{option}</span>
                              {isCorrectOption && isUserSelected && <CheckCircle2 size={14} className="text-white" />}
                              {!isCorrectOption && isUserSelected && <XCircle size={14} className="text-white" />}
                            </div>
                          );
                        })}
                      </div>

                      {answer.explanation && (
                        <div className="mt-4 p-4 bg-blue-50/50 rounded-xl border border-blue-100/50 flex gap-3">
                          <Info size={16} className="text-blue-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">Explanation</p>
                            <p className="text-xs text-blue-600/80 leading-relaxed italic">{answer.explanation}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="py-12 text-center">
            <AlertCircle className="w-8 h-8 text-rose-500 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-500">Failed to load detailed results.</p>
          </div>
        )}
      </AdminModal>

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
