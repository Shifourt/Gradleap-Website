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
  Plus,
  Loader2,
  ExternalLink
} from 'lucide-react';
import { useConfirm } from '../context/ConfirmContext';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal'; // Removing from JSX but keeping for other potential uses if needed, or just remove import if truly global. Actually, since it's global, we don't need to import it here anymore.
import { Link } from 'react-router-dom';
import { useNotification } from '../components/NotificationContext';



export const Courses = () => {
  const { user } = useAuth();
  const { confirm } = useConfirm();
  const { showNotification } = useNotification();
  const isInstructor = user?.role?.toUpperCase() === 'INSTRUCTOR';
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Selection State
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const data = await getAdminCourses();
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

  const handleDeleteClick = async (course: Course) => {
    const ok = await confirm({
      title: 'Delete Course',
      description: `Are you sure you want to permanently delete "${course.title}"? This cannot be undone.`
    });
    
    if (ok) {
        try {
            await deleteAdminCourse(course.id);
            setCourses(courses.filter(c => c.id !== course.id));
            showNotification("Course deleted successfully", "success");
        } catch (error) {
            showNotification("Failed to delete course", "error");
        }
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    const ok = await confirm({
      title: 'Bulk Delete',
      description: `Delete ${selectedIds.size} selected courses permanently?`
    });
    
    if (ok) {
        try {
            await Promise.all(Array.from(selectedIds).map(id => deleteAdminCourse(id as string)));
            setCourses(prev => prev.filter(c => !selectedIds.has(c.id)));
            setSelectedIds(new Set());
            showNotification(`${selectedIds.size} courses removed`, "success");
        } catch (e) {
            showNotification("Bulk delete failed", "error");
        }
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
      searchPlaceholder="Search courses..."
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
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        onRowClick={(item) => {
          setSelectedCourse(item as Course);
          setIsModalOpen(true);
        }}
        columns={[
          {
            header: 'Course',
            accessor: (item: Course) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center text-blue-600">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">{item.title}</span>
                  <span className="text-[10px] text-slate-400">{item.category_name || item.category}</span>
                </div>
              </div>
            )
          },
          { header: 'Instructor', accessor: (item: any) => item.instructor_name || item.instructor },
          {
            header: 'Type',
            accessor: (item: Course) => (
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter ${item.course_type === 'LIVE' ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-600'}`}>
                {item.course_type || 'RECORDED'}
              </span>
            )
          },
          {
            header: 'Price',
            accessor: (item) => `৳ ${item.price.toLocaleString()}`,
            className: 'font-bold text-slate-900'
          },
          {
            header: 'Actions',
            accessor: (item: Course) => (
              <div className="flex items-center gap-1 justify-end">
                <Link
                  to={`/courses/${item.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="px-3 py-1 bg-blue-600 text-white text-[10px] font-black uppercase rounded hover:bg-blue-700 transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Content
                </Link>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteClick(item);
                  }}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : courses.filter(c => {
          const search = searchTerm.toLowerCase();
          const matchesSearch = searchTerm === '' || 
            (c.title || '').toLowerCase().includes(search) ||
            (c.category_name || '').toLowerCase().includes(search) ||
            (c.instructor_name || '').toLowerCase().includes(search);

          const matchesType = typeFilter === 'ALL' || c.course_type === typeFilter;
          const status = c.status || 'Draft';
          const matchesStatus = statusFilter === 'ALL' || status === statusFilter;
          return matchesSearch && matchesType && matchesStatus;
        })}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedCourse ? `Edit Course: ${selectedCourse.title}` : "Create New Course"}
        mode="drawer"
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

    </ManagementLayout >
  );
};
