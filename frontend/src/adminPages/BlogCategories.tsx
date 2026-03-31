import React, { useState, useEffect } from 'react';
import {
  getAdminBlogCategories,
  createAdminBlogCategory,
  updateAdminBlogCategory,
  deleteAdminBlogCategory
} from '../api/adminService';
import { BlogCategory } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { CategoryForm, CategoryData } from '../adminComponents/CategoryForm';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { Tags, Edit, Trash2 } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

export const BlogCategories = () => {
  const { showNotification } = useNotification();
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchCategories = async () => {
    try {
      const data = await getAdminBlogCategories();
      setCategories(data);
    } catch (error) {
      console.error("Failed to fetch blog categories:", error);
      showNotification("Failed to fetch blog categories", "error");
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

  const handleEdit = (category: BlogCategory) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (category: BlogCategory) => {
    setSelectedCategory(category);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedCategory?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminBlogCategory(selectedCategory.id);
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
        const updated = await updateAdminBlogCategory(selectedCategory.id, data);
        setCategories(categories.map(c => c.id === selectedCategory.id ? updated : c));
        showNotification("Category updated successfully", "success");
      } else {
        const created = await createAdminBlogCategory(data);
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
      title="Blog Categories"
      description="Categorize your blogs for easier browsing."
      addButtonText="Add Category"
      onAdd={handleAdd}
    >
      <DataTable
        columns={[
          {
            header: 'Category Name',
            accessor: (item) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Tags className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{item.name}</div>
                  <div className="text-xs text-slate-500 font-mono mt-0.5">/{item.slug}</div>
                </div>
              </div>
            )
          },
          {
            header: 'Total Posts',
            accessor: (item) => (
              <span className="inline-flex items-center justify-center px-2.5 py-1 text-xs font-bold rounded-full bg-slate-100 text-slate-600">
                {item.post_count || 0} posts
              </span>
            )
          },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center justify-end gap-2 pr-4">
                <button
                  onClick={(e) => { e.stopPropagation(); handleEdit(item as BlogCategory); }}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                  title="Edit Category"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDeleteClick(item as BlogCategory); }}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                  title="Delete Category"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : categories}
        onRowClick={(category) => handleEdit(category as BlogCategory)}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedCategory ? "Edit Category" : "Add New Category"}
      >
        <CategoryForm
          initialData={selectedCategory || { name: '', slug: '' }}
          onSubmit={handleFormSubmit}
          isLoading={isSaving}
        />
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Category"
        description={`Are you sure you want to delete the category "${selectedCategory?.name}"? If it has linked blogs, those blogs may become uncategorized. This action is irreversible.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
