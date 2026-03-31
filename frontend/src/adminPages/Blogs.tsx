import React, { useState, useEffect } from 'react';
import {
  getAdminBlogs,
  createAdminBlog,
  updateAdminBlog,
  deleteAdminBlog,
  getAdminBlogCategories
} from '../api/adminService';
import { BlogPost, BlogCategory } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { PenTool, Edit, Trash2, FileText, CheckCircle2, Clock } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';
import { lazy, Suspense } from 'react';

// ⚡️ PERFORMANCE: Lazy Load Quill to isolate from vendor-others
const ReactQuill = lazy(() => import('react-quill-new'));
import 'react-quill-new/dist/quill.snow.css';

const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Replace spaces with -
    .replace(/[^\w-]+/g, '')  // Remove all non-word chars
    .replace(/--+/g, '-');    // Replace multiple - with single -
};

export const Blogs = () => {
  const { showNotification } = useNotification();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: '',
    author_name: 'GradLeap Expert',
    excerpt: '',
    content: '',
    status: 'DRAFT',
    is_featured: false
  });
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);

  const fetchData = async () => {
    try {
      const [blogsData, catsData] = await Promise.all([
        getAdminBlogs(),
        getAdminBlogCategories()
      ]);
      setBlogs(blogsData);
      setCategories(catsData);
    } catch (error) {
      console.error("Failed to fetch blogs:", error);
      showNotification("Failed to fetch blogs", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = () => {
    setSelectedBlog(null);
    setFormData({
      title: '',
      slug: '',
      category: categories.length > 0 ? categories[0].id.toString() : '',
      author_name: 'GradLeap Expert',
      excerpt: '',
      content: '',
      status: 'DRAFT',
      is_featured: false
    });
    setCoverImageFile(null);
    setIsModalOpen(true);
  };

  const handleEdit = (blog: BlogPost) => {
    setSelectedBlog(blog);
    setFormData({
      title: blog.title,
      slug: blog.slug,
      category: blog.category?.toString() || '',
      author_name: blog.author_name || 'GradLeap Expert',
      excerpt: blog.excerpt,
      content: blog.content,
      status: blog.status,
      is_featured: blog.is_featured
    });
    setCoverImageFile(null);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (blog: BlogPost) => {
    setSelectedBlog(blog);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedBlog?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminBlog(selectedBlog.id);
      setBlogs(blogs.filter(b => b.id !== selectedBlog.id));
      setDeleteModalOpen(false);
      showNotification("Blog deleted successfully", "success");
    } catch (error) {
      console.error("Failed to delete blog:", error);
      showNotification("Failed to delete blog", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, typeof value === 'boolean' ? (value ? 'True' : 'False') : value.toString());
      });

      if (coverImageFile) {
        data.append('cover_image', coverImageFile);
      }

      if (selectedBlog?.id) {
        await updateAdminBlog(selectedBlog.id, data);
        showNotification("Blog updated successfully", "success");
      } else {
        await createAdminBlog(data);
        showNotification("Blog created successfully", "success");
      }
      
      setIsModalOpen(false);
      fetchData(); // Refresh list to get updated data including images formatting
    } catch (error) {
      console.error("Failed to save blog:", error);
      showNotification("Failed to save blog. Please check your inputs.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ManagementLayout
      title="Blogs"
      description="Manage your blog posts and articles."
      addButtonText="Create Post"
      onAdd={handleAdd}
    >
      <DataTable
        columns={[
          {
            header: 'Post Details',
            accessor: (item: BlogPost) => (
              <div className="flex items-center gap-4 py-1">
                <div className="w-16 h-12 rounded bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-200">
                  {item.cover_image ? (
                    <img src={item.cover_image} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                      <FileText className="w-5 h-5" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 truncate max-w-[250px]">{item.title}</span>
                    {item.is_featured && (
                      <span className="px-1.5 py-0.5 bg-amber-500 text-white text-[8px] font-black uppercase rounded shadow-sm">Featured</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mt-0.5">
                    <span className="text-blue-500 font-bold">{item.author_name}</span>
                    <span>•</span>
                    <span>{item.category_name}</span>
                  </div>
                </div>
              </div>
            )
          },
          {
            header: 'Status',
            accessor: (item: BlogPost) => (
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full border ${
                item.status === 'PUBLISHED' 
                  ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                  : 'bg-amber-50 text-amber-600 border-amber-100'
              }`}>
                {item.status === 'PUBLISHED' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                {item.status}
              </span>
            )
          },
          {
            header: 'Date',
            accessor: (item: BlogPost) => (
              <span className="text-sm font-medium text-slate-600">
                {item.created_at}
              </span>
            )
          },
          {
            header: 'Actions',
            accessor: (item: BlogPost) => (
              <div className="flex items-center justify-end gap-2 pr-4">
                <button
                  onClick={(e) => { e.stopPropagation(); handleEdit(item); }}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                  title="Edit Blog"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDeleteClick(item); }}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                  title="Delete Blog"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : blogs}
        onRowClick={handleEdit}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedBlog ? "Edit Blog Post" : "Create Blog Post"}
        maxWidth="max-w-6xl"
      >
        <form onSubmit={handleFormSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => {
                    const newTitle = e.target.value;
                    const newSlug = slugify(newTitle);
                    setFormData({ ...formData, title: newTitle, slug: newSlug });
                  }}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900"
                  placeholder="e.g. 10 Tips for Machine Learning"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Slug *</label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-mono text-sm text-slate-700"
                  placeholder="e.g. 10-tips-machine-learning"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Category *</label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900"
                >
                  <option value="" disabled>Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Author Name *</label>
                <input
                  type="text"
                  required
                  value={formData.author_name}
                  onChange={(e) => setFormData({ ...formData, author_name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Cover Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setCoverImageFile(e.target.files[0]);
                    }
                  }}
                  className="w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-all"
                />
                {selectedBlog?.cover_image && !coverImageFile && (
                  <div className="mt-2 text-xs text-slate-500">Current image keeps if empty.</div>
                )}
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as 'DRAFT' | 'PUBLISHED' })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                </select>
              </div>

              <div className="flex items-center gap-3 pt-6">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={formData.is_featured}
                    onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  <span className="ml-3 text-sm font-bold text-slate-700">Featured Post</span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Short Summary / Excerpt *</label>
            <textarea
              required
              rows={3}
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm resize-none font-medium text-slate-900"
              placeholder="A brief summary of the blog post..."
            />
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <label className="block text-sm font-bold text-slate-700 bg-slate-50 p-4 border-b border-slate-200">Full Content (HTML allowed) *</label>
            <div className="bg-white">
              <Suspense fallback={<div className="h-64 flex items-center justify-center bg-slate-50 animate-pulse">Loading Editor...</div>}>
                <ReactQuill
                  theme="snow"
                  value={formData.content}
                  onChange={(val: string) => setFormData({ ...formData, content: val })}
                  className="h-64 mb-12 border-none"
                />
              </Suspense>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-blue-600/20"
            >
              {isSaving ? 'Saving...' : (selectedBlog ? 'Update Post' : 'Create Post')}
            </button>
          </div>
        </form>
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Blog Post"
        description={`Are you sure you want to delete "${selectedBlog?.title}"? This will also delete any comments attached to it. This action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
