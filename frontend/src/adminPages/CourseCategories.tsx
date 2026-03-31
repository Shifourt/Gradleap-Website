import React, { useState, useEffect } from 'react';
import {
  getAdminCourseCategories,
  createAdminCourseCategory,
  updateAdminCourseCategory,
  deleteAdminCourseCategory
} from '../api/adminService';
import { CourseCategory } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { CategoryForm, CategoryData } from '../adminComponents/CategoryForm';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { Tags, Edit, Trash2 } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

const mockCategories: CourseCategory[] = [
  { id: 'CAT-001', name: 'Web Development', slug: 'web-dev', coursesCount: 15 },
  { id: 'CAT-002', name: 'Data Science', slug: 'data-science', coursesCount: 8 },
  { id: 'CAT-003', name: 'UI/UX Design', slug: 'design', coursesCount: 5 },
  { id: 'CAT-004', name: 'Digital Marketing', slug: 'marketing', coursesCount: 12 },
];

export const CourseCategories = () => {
  const { showNotification } = useNotification();
  const [categories, setCategories] = useState<CourseCategory[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchCategories = async () => {
    try {
      const data = await getAdminCourseCategories();
      setCategories(data);
    } catch (error) {
      console.error("Failed to fetch course categories:", error);
      showNotification("Failed to fetch categories", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAdd = () => {
    setSelectedCategory(null);
    setIsModalOpen(true);
  };

  const handleEdit = (category: CourseCategory) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (category: CourseCategory) => {
    setSelectedCategory(category);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedCategory?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminCourseCategory(selectedCategory.id);
      setCategories(categories.filter(c => c.id !== selectedCategory.id));
      setDeleteModalOpen(false);
      showNotification("Category deleted successfully", "success");
    } catch (error) {
      console.error("Failed to delete category:", error);
      showNotification("Failed to delete category", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFormSubmit = async (data: Partial<CategoryData>) => {
    setIsSaving(true);
    try {
      if (selectedCategory?.id) {
        const updated = await updateAdminCourseCategory(selectedCategory.id, data);
        setCategories(categories.map(c => c.id === selectedCategory.id ? updated : c));
        showNotification("Category updated successfully", "success");
      } else {
        const created = await createAdminCourseCategory(data);
        setCategories([created, ...categories]);
        showNotification("Category created successfully", "success");
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save category:", error);
      showNotification("Failed to save category", "error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ManagementLayout
      title="Course Categories"
      description="Organize your courses into logical groups."
      addButtonText="Add Category"
      onAdd={handleAdd}
    >
      <DataTable
        columns={[
          {
            header: 'Category',
            accessor: (item) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                  <Tags className="w-4 h-4" />
                </div>
                <span className="font-semibold text-slate-900">{item.name}</span>
              </div>
            )
          },
          { header: 'Slug', accessor: 'slug', className: 'font-mono text-xs' },
          { header: 'Courses', accessor: (item) => `${item.coursesCount} Courses` },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={() => handleEdit(item as CourseCategory)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteClick(item as CourseCategory)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : categories}
      />
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedCategory ? "Edit Category" : "Add New Category"}
      >
        <CategoryForm
          initialData={selectedCategory || undefined}
          onSubmit={handleFormSubmit}
          isLoading={isSaving}
        />
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Category"
        description={`Are you sure you want to delete "${selectedCategory?.name}"? This action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
