import React, { useState, useEffect } from 'react';
import {
  getAdminBookCategories,
  createAdminBookCategory,
  updateAdminBookCategory,
  deleteAdminBookCategory
} from '../api/adminService';
import { BookCategory } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { CategoryForm, CategoryData } from '../adminComponents/CategoryForm';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { Tags, Edit, Trash2 } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

const mockCategories: BookCategory[] = [
  { id: 'BCAT-001', name: 'Programming', slug: 'programming', booksCount: 25 },
  { id: 'BCAT-002', name: 'Design', slug: 'design', booksCount: 10 },
  { id: 'BCAT-003', name: 'Business', slug: 'business', booksCount: 15 },
];
import { useAdminTable } from '../hooks/useAdminTable';

export const BookCategories = () => {
  const {
    items: categories,
    loading,
    isModalOpen,
    setIsModalOpen,
    deleteModalOpen,
    setDeleteModalOpen,
    selectedItem: selectedCategory,
    isSaving,
    isDeleting,
    handleAdd,
    handleEdit,
    handleDeleteClick,
    handleFormSubmit,
    handleDeleteConfirm
  } = useAdminTable<BookCategory>({
    fetchItems: getAdminBookCategories,
    createItem: createAdminBookCategory,
    updateItem: updateAdminBookCategory,
    deleteItem: deleteAdminBookCategory,
    itemName: 'Category'
  });

  return (
    <ManagementLayout
      title="Book Categories"
      description="Categorize your books for easier browsing."
      addButtonText="Add Category"
      onAdd={handleAdd}
    >
      <DataTable
        columns={[
          {
            header: 'Category',
            accessor: (item) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <Tags className="w-4 h-4" />
                </div>
                <span className="font-semibold text-slate-900">{item.name}</span>
              </div>
            )
          },
          { header: 'Slug', accessor: 'slug', className: 'font-mono text-xs' },
          { header: 'Books', accessor: (item: any) => `${item.book_count ?? item.booksCount ?? 0} Books` },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={() => handleEdit(item as BookCategory)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteClick(item as BookCategory)}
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
