import React, { useState, useEffect } from 'react';
import {
  getAdminInstructors,
  createAdminInstructor,
  updateAdminInstructor,
  deleteAdminInstructor
} from '../api/adminService';
import { Instructor } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { UserForm, UserData } from '../adminComponents/UserForm';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { UserRound, Mail, BookOpen, Star, Edit, Trash2 } from 'lucide-react';

const mockInstructors: Instructor[] = [
  { id: 'INS-001', name: 'John Doe', email: 'john@gradleap.com', courses: 12, rating: 4.9, status: 'Active' },
  { id: 'INS-002', name: 'Jane Smith', email: 'jane@gradleap.com', courses: 8, rating: 4.8, status: 'Active' },
  { id: 'INS-003', name: 'Alex Johnson', email: 'alex@gradleap.com', courses: 5, rating: 4.7, status: 'On Leave' },
  { id: 'INS-004', name: 'Sarah Wilson', email: 'sarah@gradleap.com', courses: 15, rating: 5.0, status: 'Active' },
];

export const Instructors = () => {
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchInstructors = async () => {
    try {
      const data = await getAdminInstructors();
      setInstructors(data);
    } catch (error) {
      console.error("Failed to fetch instructors:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInstructors();
  }, []);

  const handleAdd = () => {
    setSelectedInstructor(null);
    setIsModalOpen(true);
  };

  const handleEdit = (instructor: Instructor) => {
    setSelectedInstructor(instructor);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (instructor: Instructor) => {
    setSelectedInstructor(instructor);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedInstructor?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminInstructor(selectedInstructor.id);
      setInstructors(instructors.filter(i => i.id !== selectedInstructor.id));
      setDeleteModalOpen(false);
    } catch (error) {
      console.error("Failed to delete instructor:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFormSubmit = async (data: Partial<UserData>) => {
    setIsSaving(true);
    try {
      const instructorData: Partial<Instructor> = {
        name: `${data.first_name} ${data.last_name}`.trim(),
        email: data.email,
        status: data.status as 'Active' | 'Inactive' | 'On Leave',
        ...(data.password ? { password: data.password } as any : {})
      };

      if (selectedInstructor?.id) {
        const updated = await updateAdminInstructor(selectedInstructor.id, instructorData);
        setInstructors(instructors.map(i => i.id === selectedInstructor.id ? updated : i));
      } else {
        const created = await createAdminInstructor(instructorData);
        setInstructors([created, ...instructors]);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save instructor:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ManagementLayout
      title="Instructors"
      description="Directory of expert educators and content creators."
      addButtonText="Add Instructor"
      onAdd={handleAdd}
      searchPlaceholder="Search by name or expertise..."
    >
      <DataTable
        columns={[
          {
            header: 'Instructor',
            accessor: (item) => (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs ring-2 ring-white shadow-sm">
                  {item.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900">{item.name}</span>
                  <span className="text-xs text-slate-400 mt-0.5">{item.email}</span>
                </div>
              </div>
            )
          },
          {
            header: 'Courses',
            accessor: (item) => (
              <div className="flex items-center gap-2 text-slate-600">
                <BookOpen className="w-4 h-4" />
                <span>{item.courses} Courses</span>
              </div>
            )
          },
          {
            header: 'Rating',
            accessor: (item) => (
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-bold text-slate-900">{item.rating}</span>
              </div>
            )
          },
          {
            header: 'Status',
            accessor: (item) => (
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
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
                  onClick={() => handleEdit(item as Instructor)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteClick(item as Instructor)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : instructors}
      />
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedInstructor ? "Edit Instructor" : "Add New Instructor"}
      >
        <UserForm
          isInstructor={true}
          initialData={selectedInstructor ? {
            ...selectedInstructor,
            first_name: selectedInstructor.name.split(' ')[0],
            last_name: selectedInstructor.name.split(' ').slice(1).join(' ')
          } as UserData : undefined}
          onSubmit={handleFormSubmit}
          isLoading={isSaving}
        />
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Instructor"
        description={`Are you sure you want to delete "${selectedInstructor?.name}"? Action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
