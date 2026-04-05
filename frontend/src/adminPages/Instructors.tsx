import React, { useState, useEffect } from 'react';
import {
  getAdminInstructors,
  createAdminInstructorAccount,
  updateAdminInstructor,
  deleteAdminInstructor
} from '../api/adminService';
import { Instructor } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { InstructorForm } from '../adminComponents/InstructorForm';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { UserRound, Mail, BookOpen, Star, Edit, Trash2, Smartphone } from 'lucide-react';
import { getMediaUrl } from '../utils/mediaUrl';
import { useNotification } from '../components/NotificationContext';

import { useAdminTable } from '../hooks/useAdminTable';

export const Instructors = () => {
  const {
    items: instructors,
    loading,
    isModalOpen,
    setIsModalOpen,
    deleteModalOpen,
    setDeleteModalOpen,
    selectedItem: selectedInstructor,
    isSaving,
    isDeleting,
    handleAdd,
    handleEdit,
    handleDeleteClick,
    handleFormSubmit: baseSubmit,
    handleDeleteConfirm,
    refresh
  } = useAdminTable<Instructor>({
    fetchItems: getAdminInstructors,
    createItem: createAdminInstructorAccount,
    updateItem: updateAdminInstructor,
    deleteItem: deleteAdminInstructor,
    itemName: 'Instructor'
  });

  const { showNotification } = useNotification();

  const handleFormSubmit = async (data: any) => {
    await baseSubmit(data);
    refresh(); // Refresh to ensure backend sync
    if (!selectedInstructor) {
       showNotification("Instructor onboarding started! Welcome email sent.", "success");
    }
  };

  return (
    <ManagementLayout
      title="Instructors"
      description="Manage expert educators and content creators."
      addButtonText="Add Instructor"
      onAdd={handleAdd}
      searchPlaceholder="Search by name, email or designation..."
    >
      <DataTable
        columns={[
          {
            header: 'Instructor',
            accessor: (item: Instructor) => (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-100 flex items-center justify-center shrink-0">
                  {item.photo ? (
                    <img src={getMediaUrl(item.photo as string)} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <UserRound className="text-blue-500 w-6 h-6" />
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900 border-b border-transparent hover:border-primary transition-all cursor-default">{item.name}</span>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">
                    <Mail size={10} className="text-primary" /> {item.email}
                  </div>
                </div>
              </div>
            )
          },
          {
            header: 'Designation',
            accessor: (item: Instructor) => (
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-100 px-3 py-1 rounded-xl">
                {item.designation}
              </span>
            )
          },
          {
            header: 'Metrics',
            accessor: (item: Instructor) => (
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-600">
                  <BookOpen className="w-3.5 h-3.5 text-primary" />
                  <span>{item.courses} Courses</span>
                </div>
                {item.phone && (
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>{item.phone}</span>
                  </div>
                )}
              </div>
            )
          },
          {
            header: 'Status',
            accessor: (item: Instructor) => (
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${item.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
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
        title={selectedInstructor ? "Edit Instructor Profile" : "Add New Instructor"}
      >
        <InstructorForm
          initialData={selectedInstructor || undefined}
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
