import React, { useState, useEffect } from 'react';
import {
  getAdminEnrollments,
  createAdminEnrollment,
  updateAdminEnrollment,
  deleteAdminEnrollment
} from '../api/adminService';
import { Enrollment } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { EnrollmentForm, EnrollmentData } from '../adminComponents/EnrollmentForm';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { UserPlus, User, BookOpen, Calendar, CheckCircle2, Edit, Trash2 } from 'lucide-react';

const mockEnrollments: Enrollment[] = [
  { id: 'ENR-001', student: 'Rahat Islam', course: 'Advanced React Patterns', date: '2024-03-08', status: 'Active' },
  { id: 'ENR-002', student: 'Nusrat Jahan', course: 'Python for Data Science', date: '2024-03-08', status: 'Active' },
  { id: 'ENR-003', student: 'Tanvir Ahmed', course: 'UI/UX Design Masterclass', date: '2024-03-07', status: 'Completed' },
  { id: 'ENR-004', student: 'Sadia Afrin', course: 'Full Stack Web Dev', date: '2024-03-07', status: 'Active' },
];

export const Enrollments = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState<Enrollment | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchEnrollments = async () => {
    try {
      const data = await getAdminEnrollments();
      setEnrollments(data);
    } catch (error) {
      console.error("Failed to fetch enrollments:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const handleAdd = () => {
    setSelectedEnrollment(null);
    setIsModalOpen(true);
  };

  const handleEdit = (enrollment: Enrollment) => {
    setSelectedEnrollment(enrollment);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (enrollment: Enrollment) => {
    setSelectedEnrollment(enrollment);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedEnrollment?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminEnrollment(selectedEnrollment.id);
      setEnrollments(enrollments.filter(e => e.id !== selectedEnrollment.id));
      setDeleteModalOpen(false);
    } catch (error) {
      console.error("Failed to delete enrollment:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFormSubmit = async (data: Partial<EnrollmentData>) => {
    setIsSaving(true);
    try {
      if (selectedEnrollment?.id) {
        const updated = await updateAdminEnrollment(selectedEnrollment.id, data as Partial<Enrollment>);
        setEnrollments(enrollments.map(e => e.id === selectedEnrollment.id ? updated : e));
      } else {
        const created = await createAdminEnrollment(data as Partial<Enrollment>);
        setEnrollments([created, ...enrollments]);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save enrollment:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ManagementLayout
      title="Enrollments"
      description="Manage student course enrollments."
      addButtonText="New Enrollment"
      onAdd={handleAdd}
      searchPlaceholder="Search by student or course..."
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
          {
            header: 'Course',
            accessor: (item) => (
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-500" />
                <span className="text-slate-600">{item.course}</span>
              </div>
            )
          },
          {
            header: 'Date',
            accessor: (item) => (
              <div className="flex items-center gap-2 text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
                <span>{item.date}</span>
              </div>
            )
          },
          {
            header: 'Status',
            accessor: (item) => (
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                }`}>
                {item.status}
              </span>
            )
          },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={() => handleEdit(item as Enrollment)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteClick(item as Enrollment)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : enrollments}
      />
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedEnrollment ? "Edit Enrollment" : "Add New Enrollment"}
      >
        <EnrollmentForm
          initialData={selectedEnrollment || undefined}
          onSubmit={handleFormSubmit}
          isLoading={isSaving}
        />
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Enrollment"
        description={`Are you sure you want to delete this enrollment for ${selectedEnrollment?.student}? Action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
