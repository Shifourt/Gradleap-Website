import React, { useState, useEffect } from 'react';
import {
  getAdminBlogComments,
  updateAdminBlogComment,
  deleteAdminBlogComment
} from '../api/adminService';
import { BlogComment } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { MessageCircle, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

export const BlogComments = () => {
  const { showNotification } = useNotification();
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [loading, setLoading] = useState(true);

  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedComment, setSelectedComment] = useState<BlogComment | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchComments = async () => {
    try {
      const data = await getAdminBlogComments();
      setComments(data);
    } catch (error) {
      console.error("Failed to fetch blog comments:", error);
      showNotification("Failed to fetch blog comments", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const handleToggleApproval = async (comment: BlogComment) => {
    try {
      const updated = await updateAdminBlogComment(comment.id, { is_approved: !comment.is_approved });
      setComments(comments.map(c => c.id === comment.id ? updated : c));
      showNotification(`Comment ${updated.is_approved ? 'approved' : 'rejected'}`, "success");
    } catch (error) {
      console.error("Error toggling comment approval", error);
      showNotification("Failed to update comment", "error");
    }
  };

  const handleDeleteClick = (comment: BlogComment) => {
    setSelectedComment(comment);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedComment?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminBlogComment(selectedComment.id);
      setComments(comments.filter(c => c.id !== selectedComment.id));
      setDeleteModalOpen(false);
      showNotification("Comment deleted", "success");
    } catch (error) {
      console.error("Failed to delete comment:", error);
      showNotification("Failed to delete comment", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <ManagementLayout
      title="Blog Comments"
      description="Manage comments across all blog posts."
    >
      <DataTable
        columns={[
          {
            header: 'Comment Details',
            accessor: (item: BlogComment) => (
              <div className="flex items-start gap-3 py-1">
                <div className="mt-1 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 shadow-sm flex-shrink-0">
                  <span className="text-xs font-bold text-slate-500">{item.author_name.charAt(0).toUpperCase()}</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{item.author_name}</span>
                    <span className="text-xs text-slate-400 font-medium">on</span>
                    <span className="text-xs text-blue-600 font-medium truncate max-w-[200px]">{item.post_title}</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1 line-clamp-2">"{item.content}"</p>
                  <div className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-wider flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" /> {item.created_at}
                  </div>
                </div>
              </div>
            )
          },
          {
            header: 'Status',
            accessor: (item: BlogComment) => (
              <button
                onClick={(e) => { e.stopPropagation(); handleToggleApproval(item); }}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full border transition-all ${
                  item.is_approved 
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100 hover:border-emerald-200' 
                    : 'bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100 hover:border-rose-200'
                }`}
                title={item.is_approved ? "Click to Reject (Hide)" : "Click to Approve (Show)"}
              >
                {item.is_approved ? (
                  <><CheckCircle className="w-3.5 h-3.5" /> Approved</>
                ) : (
                  <><XCircle className="w-3.5 h-3.5" /> Rejected</>
                )}
              </button>
            )
          },
          {
            header: 'Actions',
            accessor: (item: BlogComment) => (
              <div className="flex items-center justify-end gap-2 pr-4">
                <button
                  onClick={(e) => { e.stopPropagation(); handleDeleteClick(item); }}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                  title="Delete Comment"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : comments}
      />

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Comment"
        description={`Are you sure you want to permanently delete this comment by ${selectedComment?.author_name}? This action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
