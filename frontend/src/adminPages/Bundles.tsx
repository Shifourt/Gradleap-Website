import React, { useState, useEffect } from 'react';
import { adminService } from '../api/adminService';
import { AdminModal } from '../adminComponents/AdminModal';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { Bundle } from '../utils/adminTypes';
import { 
  Package, 
  Trash2, 
  Edit, 
  Calendar,
  CheckCircle2,
  XCircle,
  ShoppingBag,
  BookOpen
} from 'lucide-react';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { useNotification } from '../components/NotificationContext';
import { BundleForm } from '../adminComponents/BundleForm';

export const Bundles = () => {
    const { showNotification } = useNotification();
    const [bundles, setBundles] = useState<Bundle[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedBundle, setSelectedBundle] = useState<Bundle | null>(null);

    const fetchBundles = async () => {
        setLoading(true);
        try {
            const data = await adminService.getAdminBundles();
            setBundles(data);
        } catch (error) {
            console.error("Failed to fetch bundles:", error);
            showNotification("Failed to load combo offers", "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBundles();
    }, []);

    const handleDeleteClick = (bundle: Bundle) => {
        setSelectedBundle(bundle);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!selectedBundle?.id) return;
        setIsDeleting(true);
        try {
            await adminService.deleteAdminBundle(selectedBundle.id);
            setBundles(bundles.filter(b => b.id !== selectedBundle.id));
            setDeleteModalOpen(false);
            showNotification("Combo offer deleted successfully", "success");
        } catch (error) {
            console.error("Failed to delete bundle:", error);
            showNotification("Failed to delete combo offer", "error");
        } finally {
            setIsDeleting(false);
        }
    };

    const handleBulkDelete = async () => {
        if (selectedIds.size === 0) return;
        if (!window.confirm(`Delete ${selectedIds.size} combo offers?`)) return;
        try {
            await Promise.all(Array.from(selectedIds).map(id => adminService.deleteAdminBundle(id as string)));
            setBundles(prev => prev.filter(b => !selectedIds.has(b.id)));
            setSelectedIds(new Set());
            showNotification(`${selectedIds.size} combo offers removed`, "success");
        } catch (e) {
            showNotification("Bulk delete failed", "error");
        }
    };

    return (
        <ManagementLayout
            title="Combo Offers"
            description="Manage your product bundles and promotional packs."
            addButtonText="Create Bundle"
            onAdd={() => {
                setSelectedBundle(null);
                setIsModalOpen(true);
            }}
            searchPlaceholder="Search bundles..."
            onSearch={setSearchTerm}
            searchValue={searchTerm}
            bulkActions={selectedIds.size > 0 ? (
                <>
                    <span className="text-[10px] font-black uppercase text-blue-400">{selectedIds.size} Selected</span>
                    <div className="h-4 w-px bg-white/10" />
                    <button onClick={handleBulkDelete} className="text-[10px] font-black uppercase text-rose-400 hover:text-rose-300">Delete All</button>
                </>
            ) : null}
        >
            <DataTable
                selectedIds={selectedIds}
                onSelectionChange={setSelectedIds}
                onRowClick={(item) => {
                    setSelectedBundle(item as Bundle);
                    setIsModalOpen(true);
                }}
                columns={[
                    {
                        header: 'Combo Details',
                        accessor: (item: Bundle) => (
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-8 rounded bg-slate-50 overflow-hidden flex-shrink-0 border border-slate-100 flex items-center justify-center">
                                    {item.thumbnail ? (
                                        <img src={typeof item.thumbnail === 'string' ? item.thumbnail : URL.createObjectURL(item.thumbnail)} alt={item.title} className="w-full h-full object-cover" />
                                    ) : (
                                        <Package className="w-4 h-4 text-slate-300" />
                                    )}
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <span className="font-bold text-slate-900 truncate max-w-[200px]">{item.title}</span>
                                    <div className="flex items-center gap-2 mt-0.5">
                                        <div className="flex items-center gap-1 text-[8px] font-black uppercase text-slate-400 tracking-tighter">
                                          <BookOpen size={10} />
                                          {item.courses?.length || 0} Courses
                                        </div>
                                        <div className="flex items-center gap-1 text-[8px] font-black uppercase text-slate-400 tracking-tighter">
                                          <ShoppingBag size={10} />
                                          {item.books?.length || 0} Books
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    },
                    {
                        header: 'Pricing',
                        accessor: (item: Bundle) => (
                            <div className="flex flex-col">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] line-through text-slate-400 font-bold">
                                        ৳{Number(item.total_original_price).toFixed(0)}
                                    </span>
                                    <span className="text-xs font-black text-emerald-600">
                                        ৳{Number(item.bundle_price).toFixed(0)}
                                    </span>
                                </div>
                                <span className="text-[8px] font-black uppercase text-blue-500 bg-blue-50 px-1.5 py-0.5 rounded w-fit mt-1">
                                    Save {Number(item.discount_percentage)}%
                                </span>
                            </div>
                        )
                    },
                    {
                        header: 'Status',
                        accessor: (item: Bundle) => (
                            <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 w-fit ${
                                item.is_active 
                                ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                                : 'bg-slate-100 text-slate-400 border border-slate-200'
                            }`}>
                                {item.is_active ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                                {item.is_active ? 'Active' : 'Inactive'}
                            </span>
                        )
                    },
                    {
                        header: 'Actions',
                        accessor: (item: Bundle) => (
                            <div className="flex items-center gap-1 justify-end">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedBundle(item);
                                        setIsModalOpen(true);
                                    }}
                                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                >
                                    <Edit className="w-4 h-4" />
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
                data={loading ? [] : bundles.filter(b => {
                    const search = searchTerm.toLowerCase();
                    return searchTerm === '' || b.title.toLowerCase().includes(search);
                })}
            />

            <AdminModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={selectedBundle ? `Edit Bundle` : "Create New Bundle"}
                mode="drawer"
            >
                <BundleForm
                    isLoading={isSaving}
                    initialData={selectedBundle || undefined}
                    onSubmit={async (data) => {
                        setIsSaving(true);
                        try {
                            if (selectedBundle?.id) {
                                const updated = await adminService.updateAdminBundle(selectedBundle.id, data);
                                setBundles(prev => prev.map(b => b.id === selectedBundle.id ? updated : b));
                                showNotification("Combo offer updated", "success");
                            } else {
                                const created = await adminService.createAdminBundle(data);
                                setBundles(prev => [created, ...prev]);
                                showNotification("Combo offer created", "success");
                            }
                            setIsModalOpen(false);
                        } catch (error: any) {
                            console.error("Failed to save combo offer:", error);
                            const msg = error.response?.data?.detail || error.response?.data?.message || "Failed to save combo offer";
                            showNotification(msg, "error");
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
                title="Delete Combo Offer"
                description={`Permanently remove "${selectedBundle?.title}"?`}
                isDeleting={isDeleting}
            />
        </ManagementLayout>
    );
};
