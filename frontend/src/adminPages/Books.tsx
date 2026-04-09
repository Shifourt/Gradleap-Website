import React, { useState, useEffect } from 'react';
import { getAdminBooks, createAdminBook, updateAdminBook, deleteAdminBook } from '../api/adminService';
import { AdminModal } from '../adminComponents/AdminModal';
import { BookForm } from '../adminComponents/BookForm';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { Book } from '../utils/adminTypes';
import {
  ShoppingBag,
  Edit,
  Trash2,
  Eye,
  Package,
  BookOpen,
  Smartphone,
  Hash,
  Tag
} from 'lucide-react';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { useNotification } from '../components/NotificationContext';

export const Books = () => {
  const { showNotification } = useNotification();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Selection State
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const data = await getAdminBooks();
      setBooks(data);
    } catch (error) {
      console.error("Failed to fetch books:", error);
      showNotification("Failed to fetch products", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDeleteClick = (book: Book) => {
    setSelectedBook(book);
    setDeleteModalOpen(true);
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (!window.confirm(`Delete ${selectedIds.size} products?`)) return;
    try {
      await Promise.all(Array.from(selectedIds).map(id => deleteAdminBook(id as string)));
      setBooks(prev => prev.filter(b => !selectedIds.has(b.id)));
      setSelectedIds(new Set());
      showNotification(`${selectedIds.size} products removed`, "success");
    } catch (e) {
      showNotification("Bulk delete failed", "error");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedBook?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminBook(selectedBook.id);
      setBooks(books.filter(b => b.id !== selectedBook.id));
      setDeleteModalOpen(false);
      showNotification("Product deleted successfully", "success");
    } catch (error) {
      console.error("Failed to delete book:", error);
      showNotification("Failed to delete product", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <ManagementLayout
      title="Library"
      description="Books and physical assets catalog."
      addButtonText="Create Product"
      onAdd={() => {
        setSelectedBook(null);
        setIsModalOpen(true);
      }}
      searchPlaceholder="Search product..."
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
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
        >
          <option value="ALL">All Types</option>
          <option value="DIGITAL">Digital Only</option>
          <option value="PHYSICAL">Physical Only</option>
        </select>
      }
    >
      <DataTable
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        onRowClick={(item) => {
          setSelectedBook(item as Book);
          setIsModalOpen(true);
        }}
        columns={[
          {
            header: 'Product',
            accessor: (item: Book) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-10 rounded bg-slate-50 overflow-hidden flex-shrink-0 border border-slate-100 relative group">
                  {item.thumbnail ? (
                    <img src={typeof item.thumbnail === 'string' ? item.thumbnail : ''} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                      <ShoppingBag className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-slate-900 truncate max-w-[180px]">{item.title}</span>
                  <span className="text-[10px] text-slate-400 font-bold">{item.category_name || item.category}</span>
                </div>
              </div>
            )
          },
          {
            header: 'Type',
            accessor: (item: Book) => (
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter border ${item.product_type === 'DIGITAL'
                ? 'bg-blue-50 text-blue-600 border-blue-100'
                : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                }`}>
                {item.product_type}
              </span>
            )
          },
          {
            header: 'Price',
            accessor: (item: Book) => (
              <span className="font-bold text-slate-900">৳ {item.price.toLocaleString()}</span>
            )
          },
          {
            header: 'Actions',
            accessor: (item: Book) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const url = item.preview_url || (typeof item.ebook_file === 'string' ? item.ebook_file : undefined);
                    if (url) window.open(url, '_blank');
                  }}
                  className={`p-2 rounded-lg transition-all ${item.preview_url || item.product_type === 'DIGITAL' ? 'text-blue-500 hover:bg-blue-50' : 'text-slate-200 cursor-not-allowed'}`}
                >
                  <Eye className="w-4 h-4" />
                </button>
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
        data={loading ? [] : books.filter(b => {
          const search = searchTerm.toLowerCase();
          const matchesSearch = searchTerm === '' || b.title.toLowerCase().includes(search);
          const matchesType = typeFilter === 'ALL' || b.product_type === typeFilter;
          return matchesSearch && matchesType;
        })}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedBook ? `Edit Product` : "Create Product"}
        mode="drawer"
      >
        <BookForm
          isLoading={isSaving}
          initialData={selectedBook || undefined}
          onSubmit={async (data) => {
            setIsSaving(true);
            try {
              if (selectedBook?.id) {
                const updated = await updateAdminBook(selectedBook.id, data);
                setBooks(prev => prev.map(b => b.id === selectedBook.id ? updated : b));
                showNotification("Product updated successfully", "success");
              } else {
                const created = await createAdminBook(data);
                setBooks(prev => [created, ...prev]);
                showNotification("Product created successfully", "success");
              }
              setIsModalOpen(false);
            } catch (error) {
              console.error("Failed to save product:", error);
              showNotification("Failed to save product", "error");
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
        title="Delete Product"
        description={`Permanently remove "${selectedBook?.title}"?`}
        isDeleting={isDeleting}
      />
    </ManagementLayout >
  );
};
