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

export const Students = () => {
  const { showNotification } = useNotification();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All Status');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchStudents = async () => {
    try {
      const data = await getAdminStudents();
      setStudents(data);
    } catch (error) {
      console.error("Failed to fetch students:", error);
      showNotification("Failed to fetch students", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAdd = () => {
    setSelectedStudent(null);
    setIsModalOpen(true);
  };

  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (student: Student) => {
    setSelectedStudent(student);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedStudent?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminStudent(selectedStudent.id);
      setStudents(students.filter(s => s.id !== selectedStudent.id));
      setDeleteModalOpen(false);
      showNotification("Student deleted successfully", "success");
    } catch (error) {
      console.error("Failed to delete student:", error);
      showNotification("Failed to delete student", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFormSubmit = async (data: Partial<UserData>) => {
    setIsSaving(true);
    try {
      const studentData: Partial<Student> = {
        name: `${data.first_name} ${data.last_name}`.trim(),
        email: data.email,
        status: data.status as 'Active' | 'Inactive',
      };

      if (selectedStudent?.id) {
        const updated = await updateAdminStudent(selectedStudent.id, studentData);
        setStudents(students.map(s => s.id === selectedStudent.id ? updated : s));
        showNotification("Student updated successfully", "success");
      } else {
        const created = await createAdminStudent(studentData);
        setStudents([created, ...students]);
        showNotification("Student invited successfully", "success");
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save student:", error);
      showNotification("Failed to save student", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const currentStudents = students;
  const filteredStudents = statusFilter === 'All Status'
    ? currentStudents
    : currentStudents.filter(s => s.status === statusFilter);

  return (
    <ManagementLayout
      title="Students"
      description="Manage your student community and their learning progress."
      addButtonText="Invite Student"
      onAdd={handleAdd}
      searchPlaceholder="Search by name or email..."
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
        columns={[
          {
            header: 'Student',
            accessor: (item) => (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs ring-2 ring-white shadow-sm">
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
            header: 'Joined',
            accessor: (item) => (
              <div className="flex items-center gap-2 text-slate-500">
                <Calendar className="w-4 h-4" />
                <span>{item.joined}</span>
              </div>
            )
          },
          {
            header: 'Courses',
            accessor: (item) => (
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-500" />
                <span className="font-medium">{item.courses} Enrolled</span>
              </div>
            )
          },
          {
            header: 'Status',
            accessor: (item) => (
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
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
                  onClick={() => handleEdit(item as Student)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteClick(item as Student)}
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
        description={`Are you sure you want to delete "${selectedStudent?.name}"? Action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
