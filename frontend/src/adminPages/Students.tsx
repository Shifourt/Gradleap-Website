import React, { useState, useEffect } from 'react';
import {
  getAdminStudents,
  createAdminStudent,
  updateAdminStudent,
  deleteAdminStudent
} from '../api/adminService';
import { Student } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { UserForm, UserData } from '../adminComponents/UserForm';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { User, Mail, Calendar, Award, Edit, Trash2 } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

const mockStudents: Student[] = [
  { id: 'STU-001', name: 'Rahat Islam', email: 'rahat@example.com', joined: '2024-01-15', courses: 4, status: 'Active' },
  { id: 'STU-002', name: 'Nusrat Jahan', email: 'nusrat@example.com', joined: '2024-02-10', courses: 2, status: 'Active' },
  { id: 'STU-003', name: 'Tanvir Ahmed', email: 'tanvir@example.com', joined: '2023-11-20', courses: 7, status: 'Inactive' },
  { id: 'STU-004', name: 'Sadia Afrin', email: 'sadia@example.com', joined: '2024-03-01', courses: 1, status: 'Active' },
  { id: 'STU-005', name: 'Kamrul Hasan', email: 'kamrul@example.com', joined: '2023-12-05', courses: 5, status: 'Active' },
];

import { useAdminTable } from '../hooks/useAdminTable';

export const Students = () => {
  const { showNotification } = useNotification();
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

  const {
    items: students,
    loading,
    isModalOpen,
    setIsModalOpen,
    deleteModalOpen,
    setDeleteModalOpen,
    selectedItem: selectedStudent,
    isSaving,
    isDeleting,
    handleAdd,
    handleEdit,
    handleDeleteClick,
    handleFormSubmit: baseSubmit,
    handleDeleteConfirm,
    setItems: setStudents
  } = useAdminTable<Student>({
    fetchItems: getAdminStudents,
    createItem: createAdminStudent,
    updateItem: updateAdminStudent,
    deleteItem: deleteAdminStudent,
    itemName: 'Student'
  });

  const handleFormSubmit = async (data: Partial<UserData>) => {
    const studentData: Partial<Student> = {
      name: `${data.first_name} ${data.last_name}`.trim(),
      email: data.email,
      status: data.status as 'Active' | 'Inactive',
    };
    await baseSubmit(studentData);
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (!window.confirm(`Delete ${selectedIds.size} students? This is permanent.`)) return;
    try {
      await Promise.all(Array.from(selectedIds).map(id => deleteAdminStudent(id as string)));
      setStudents(prev => prev.filter(s => !selectedIds.has(s.id)));
      setSelectedIds(new Set());
      showNotification(`${selectedIds.size} students removed`, "success");
    } catch (e) {
      showNotification("Bulk delete failed", "error");
    }
  };

  const filteredStudents = students.filter(s => {
    const matchesStatus = statusFilter === 'All Status' || s.status === statusFilter;
    const search = searchTerm.toLowerCase();
    const matchesSearch = searchTerm === '' || 
      (s.name || '').toLowerCase().includes(search) ||
      (s.email || '').toLowerCase().includes(search);
    return matchesStatus && matchesSearch;
  });

  return (
    <ManagementLayout
      title="Students"
      description="Manage your student community and progress."
      addButtonText="Invite Student"
      onAdd={handleAdd}
      searchPlaceholder="Search by name or email..."
      onSearch={setSearchTerm}
      searchValue={searchTerm}
      bulkActions={selectedIds.size > 0 ? (
        <>
          <span className="text-[10px] font-black uppercase text-blue-400">{selectedIds.size} Selected</span>
          <div className="h-4 w-px bg-white/10" />
          <button onClick={handleBulkDelete} className="text-[10px] font-black uppercase text-rose-400 hover:text-rose-300">Delete All</button>
        </>
      ) : null}
      filters={
        <select
          className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      }
    >
      <DataTable
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        onRowClick={handleEdit}
        columns={[
          {
            header: 'Student',
            accessor: (item) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-[10px] ring-2 ring-white shadow-sm">
                  {item.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">{item.name}</span>
                  <span className="text-[10px] text-slate-400">{item.email}</span>
                </div>
              </div>
            )
          },
          {
            header: 'Joined',
            accessor: (item) => (
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <Calendar className="w-3.5 h-3.5" />
                <span>{item.joined}</span>
              </div>
            )
          },
          {
            header: 'Courses',
            accessor: (item) => (
              <div className="flex items-center gap-2 text-xs">
                <Award className="w-3.5 h-3.5 text-blue-500" />
                <span className="font-bold">{item.courses} Items</span>
              </div>
            )
          },
          {
            header: 'Status',
            accessor: (item) => (
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                {item.status}
              </span>
            )
          },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={(e) => { e.stopPropagation(); handleDeleteClick(item as Student); }}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : filteredStudents}
      />
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedStudent ? "Edit Student" : "Invite New Student"}
        mode="drawer"
      >
        <UserForm
          initialData={selectedStudent ? {
            ...selectedStudent,
            first_name: selectedStudent.name.split(' ')[0],
            last_name: selectedStudent.name.split(' ').slice(1).join(' ')
          } as UserData : undefined}
          onSubmit={handleFormSubmit}
          isLoading={isSaving}
        />
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Student"
        description={`Permanently delete student "${selectedStudent?.name}"?`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
