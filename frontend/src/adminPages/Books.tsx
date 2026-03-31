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
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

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

  return (
    <ManagementLayout
      title="Inventory Management"
      description="List and manage your physical books and digital assets."
      addButtonText="Create Product"
      onAdd={() => {
        setSelectedBook(null);
        setIsModalOpen(true);
      }}
      searchPlaceholder="Search by title, author, or ISBN..."
      filters={
        <>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
          >
            <option value="ALL">All Types</option>
            <option value="DIGITAL">Digital Only</option>
            <option value="PHYSICAL">Physical Only</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
          >
            <option value="ALL">All Categories</option>
            {Array.from(new Set(books.map(b => b.category_name || b.category))).filter(Boolean).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </>
      }
    >
      <DataTable
        columns={[
          {
            header: 'Product Details',
            accessor: (item: Book) => (
              <div className="flex items-center gap-4 py-1">
                <div className="w-12 h-16 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-200 shadow-sm relative group">
                  {item.thumbnail ? (
                    <img src={typeof item.thumbnail === 'string' ? item.thumbnail : ''} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Eye className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 truncate max-w-[200px]">{item.title}</span>
                    {item.is_featured && (
                      <span className="px-1.5 py-0.5 bg-amber-500 text-white text-[8px] font-black uppercase rounded shadow-sm">Featured</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mt-0.5">
                    <span className="text-blue-500 font-bold">{item.author}</span>
                    <span>•</span>
                    <span>{item.category_name || item.category}</span>
                  </div>
                  {item.isbn && (
                    <div className="flex items-center gap-1 text-[9px] text-slate-400 font-bold mt-1 tracking-wider uppercase">
                      <Hash className="w-3 h-3" /> {item.isbn}
                    </div>
                  )}
                </div>
              </div>
            )
          },
          {
            header: 'Type',
            accessor: (item: Book) => (
              <div className="flex flex-col gap-1">
                <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter w-fit border ${item.product_type === 'DIGITAL'
                  ? 'bg-blue-50 text-blue-600 border-blue-100'
                  : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                  }`}>
                  <span className="flex items-center gap-1">
                    {item.product_type === 'DIGITAL' ? <Smartphone className="w-3 h-3" /> : <Package className="w-3 h-3" />}
                    {item.product_type}
                  </span>
                </span>
                {!item.is_active && (
                  <span className="text-[9px] text-rose-500 font-bold uppercase italic ml-1">Draft</span>
                )}
              </div>
            )
          },
          {
            header: 'Price',
            accessor: (item: Book) => (
              <div className="flex flex-col">
                <span className={`font-bold text-sm ${item.is_discounted ? 'text-emerald-600' : 'text-slate-900'}`}>
                  ৳ {item.is_discounted ? (item.discounted_price || 0).toLocaleString() : (item.price || 0).toLocaleString()}
                </span>
                {item.is_discounted && (
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <span className="line-through italic">৳ {item.price.toLocaleString()}</span>
                    <span className="text-rose-500 font-black">-{item.discount_percentage}%</span>
                  </div>
                )}
              </div>
            )
          },
          {
            header: 'Inventory',
            accessor: (item: Book) => (
              item.product_type === 'PHYSICAL' ? (
                <div className="flex flex-col gap-1.5 w-32">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase text-slate-400 px-1">
                    <span>Stock</span>
                    <span className={item.stock! < 10 ? 'text-rose-500' : 'text-slate-600'}>{item.stock} Units</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${item.stock! < 20 ? 'bg-rose-500' : item.stock! < 50 ? 'bg-amber-500' : 'bg-emerald-500'
                        }`}
                      style={{ width: `${Math.min((item.stock! / 100) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-slate-400">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase">Unlimited</span>
                </div>
              )
            )
          },
          {
            header: 'Actions',
            accessor: (item: Book) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={() => {
                    const url = item.preview_url || (typeof item.ebook_file === 'string' ? item.ebook_file : undefined);
                    if (url) window.open(url, '_blank');
                  }}
                  className={`p-2 rounded-lg transition-all ${item.preview_url || item.product_type === 'DIGITAL' ? 'text-blue-500 hover:bg-blue-50' : 'text-slate-200 cursor-not-allowed'}`}
                  title={item.preview_url ? "View Preview" : "View E-book"}
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setSelectedBook(item);
                    setIsModalOpen(true);
                  }}
                  className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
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
        data={loading ? [] : books.filter(b => {
          const matchesType = typeFilter === 'ALL' || b.product_type === typeFilter;
          const matchesCategory = categoryFilter === 'ALL' || (b.category_name || b.category) === categoryFilter;
          return matchesType && matchesCategory;
        })}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedBook ? `Edit Product: ${selectedBook.title}` : "Create New Product"}
        maxWidth="max-w-4xl"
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
        title="Delete Resource"
        description={`This action is permanent. Are you sure you want to delete "${selectedBook?.title}" from the catalog?`}
        isDeleting={isDeleting}
      />
    </ManagementLayout >
  );
};
