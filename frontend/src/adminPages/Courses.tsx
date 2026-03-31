import React, { useState, useEffect } from 'react';
import { getAdminCourses, createAdminCourse, updateAdminCourse, deleteAdminCourse } from '../api/adminService';
import { useAuth } from '../context/AuthContext';
import { AdminModal } from '../adminComponents/AdminModal';
import { CourseForm } from '../adminComponents/CourseForm';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { Course } from '../utils/adminTypes';
import {
  BookOpen,
  Edit,
  Trash2,
  Eye,
  Loader2,
  ExternalLink
} from 'lucide-react';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { Link } from 'react-router-dom';
import { useNotification } from '../components/NotificationContext';

const mockCourses: Course[] = [
  { id: 'CRS-001', title: 'Advanced React Patterns', slug: 'adv-react', course_type: 'RECORDED', category: 'Web Development', price: 4500, instructors: [], instructor_name: 'John Doe', status: 'Published', is_featured: true, is_discounted: false, allow_installments: false, installment_count: 1, installment_duration_days: 30, installment_total_price: 0 },
  { id: 'CRS-002', title: 'Python for Data Science', slug: 'py-ds', course_type: 'RECORDED', category: 'Data Science', price: 3500, instructors: [], instructor_name: 'Jane Smith', status: 'Published', is_featured: false, is_discounted: true, discounted_price: 2500, allow_installments: false, installment_count: 1, installment_duration_days: 30, installment_total_price: 0 },
  { id: 'CRS-003', title: 'UI/UX Design Masterclass', slug: 'ui-ux', course_type: 'LIVE', category: 'Design', price: 2800, instructors: [], instructor_name: 'Alex Johnson', status: 'Draft', is_featured: false, is_discounted: false, allow_installments: false, installment_count: 1, installment_duration_days: 30, installment_total_price: 0 },
  { id: 'CRS-004', title: 'Digital Marketing 101', slug: 'dg-mkt', course_type: 'RECORDED', category: 'Marketing', price: 1500, instructors: [], instructor_name: 'Sarah Wilson', status: 'Published', is_featured: false, is_discounted: false, allow_installments: false, installment_count: 1, installment_duration_days: 30, installment_total_price: 0 },
  { id: 'CRS-005', title: 'Full Stack Web Dev', slug: 'fs-web', course_type: 'LIVE', category: 'Web Development', price: 8500, instructors: [], instructor_name: 'Mike Brown', status: 'Draft', is_featured: true, is_discounted: false, allow_installments: false, installment_count: 1, installment_duration_days: 30, installment_total_price: 0 },
];

export const Courses = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const isInstructor = user?.role?.toUpperCase() === 'INSTRUCTOR';
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      console.log('--- DEBUG: FETCHING COURSES ---');
      const data = await getAdminCourses();
      console.log('--- DEBUG: COURSES DATA RECEIVED ---', data);
      setCourses(data);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
      showNotification("Failed to fetch courses", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDeleteClick = (course: Course) => {
    setSelectedCourse(course);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedCourse?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminCourse(selectedCourse.id);
      setCourses(courses.filter(c => c.id !== selectedCourse.id));
      setDeleteModalOpen(false);
      showNotification("Course deleted successfully", "success");
    } catch (error) {
      console.error("Failed to delete course:", error);
      showNotification("Failed to delete course", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <ManagementLayout
      title="Courses"
      description="Manage your course catalog and curriculum."
    addButtonText={isInstructor ? undefined : "Create Course"}
    onAdd={isInstructor ? undefined : () => {
      setSelectedCourse(null);
      setIsModalOpen(true);
    }}
      searchPlaceholder="Search courses by title or instructor..."
      filters={
        <>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
          >
            <option value="ALL">All Types</option>
            <option value="RECORDED">Recorded</option>
            <option value="LIVE">Live</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
          >
            <option value="ALL">All Categories</option>
            <option value="Web Development">Web Development</option>
            <option value="Data Science">Data Science</option>
            <option value="Design">Design</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
          >
            <option value="ALL">Status: All</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>
        </>
      }
    >
      <DataTable
        columns={[
          {
            header: 'Course',
            accessor: (item: Course) => (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900">{item.title}</span>
                  <span className="text-xs text-slate-400 mt-0.5">{item.category_name || item.category}</span>
                </div>
              </div>
            )
          },
          { header: 'Instructor', accessor: (item: any) => item.instructor_name || item.instructor },
          {
            header: 'Type',
            accessor: (item: Course) => (
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter ${item.course_type === 'LIVE' ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-600'
                }`}>
                {item.course_type || 'RECORDED'}
              </span>
            )
          },
          {
            header: 'Price',
            accessor: (item) => `৳ ${item.price.toLocaleString()}`,
            className: 'font-semibold text-slate-900'
          },
          {
            header: 'Status',
            accessor: (item: Course) => {
              const status = item.status || 'Draft';
              return (
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${status === 'Published' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                  }`}>
                  {status}
                </span>
              );
            }
          },
          {
            header: 'Actions',
            accessor: (item: Course) => (
              <div className="flex items-center gap-1 justify-end">
                <Link
                  to={`/courses/${item.id}`}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Eye className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => {
                    setSelectedCourse(item);
                    setIsModalOpen(true);
                  }}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteClick(item)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : (() => {
          const filtered = courses.filter(c => {
            const matchesType = typeFilter === 'ALL' || c.course_type === typeFilter;
            const matchesCategory = categoryFilter === 'ALL' || c.category === categoryFilter || c.category_name === categoryFilter;
            const status = c.status || 'Draft';
            const matchesStatus = statusFilter === 'ALL' || status === statusFilter;
            return matchesType && matchesCategory && matchesStatus;
          });
          console.log('--- DEBUG: FILTERED COURSES ---', filtered.length, 'out of', courses.length);
          return filtered;
        })()}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedCourse ? `Edit Course: ${selectedCourse.title}` : "Create New Course"}
      >
        <CourseForm
          isLoading={isSaving}
          initialData={selectedCourse || undefined}
          onSubmit={async (data) => {
            setIsSaving(true);
            try {
              if (selectedCourse?.id) {
                const updated = await updateAdminCourse(selectedCourse.id, data);
                setCourses(prev => prev.map(c => c.id === selectedCourse.id ? updated : c));
                showNotification("Course updated successfully", "success");
              } else {
                const created = await createAdminCourse(data);
                setCourses(prev => [created, ...prev]);
                showNotification("Course created successfully", "success");
              }
              setIsModalOpen(false);
            } catch (error) {
              console.error("Failed to save course:", error);
              showNotification("Failed to save course", "error");
            } finally {
              setIsSaving(false);
            }
          }}
        />
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Course"
        description={`Are you sure you want to delete "${selectedCourse?.title}"? This action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout >
  );
};
