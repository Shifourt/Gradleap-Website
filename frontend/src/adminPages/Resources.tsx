import React, { useState, useEffect } from 'react';
import { adminService } from '../api/adminService';
import { AdminModal } from '../adminComponents/AdminModal';
import { ResourceForm } from '../adminComponents/ResourceForm';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { FreeResource } from '../utils/adminTypes';
import { 
  FileText, 
  Trash2, 
  Eye, 
  Download,
  Calendar,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { useNotification } from '../components/NotificationContext';

export const Resources = () => {
    const { showNotification } = useNotification();
    const [resources, setResources] = useState<FreeResource[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedResource, setSelectedResource] = useState<FreeResource | null>(null);

    const fetchResources = async () => {
        setLoading(true);
        try {
            const data = await adminService.getAdminResources();
            setResources(data);
        } catch (error) {
            console.error("Failed to fetch resources:", error);
            showNotification("Failed to load resources", "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleDeleteClick = (resource: FreeResource) => {
        setSelectedResource(resource);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!selectedResource?.id) return;
        setIsDeleting(true);
        try {
            await adminService.deleteAdminResource(selectedResource.id);
            setResources(resources.filter(r => r.id !== selectedResource.id));
            setDeleteModalOpen(false);
            showNotification("Resource deleted successfully", "success");
        } catch (error) {
            console.error("Failed to delete resource:", error);
            showNotification("Failed to delete resource", "error");
        } finally {
            setIsDeleting(false);
        }
    };

    const handleBulkDelete = async () => {
        if (selectedIds.size === 0) return;
        if (!window.confirm(`Delete ${selectedIds.size} resources?`)) return;
        try {
            await Promise.all(Array.from(selectedIds).map(id => adminService.deleteAdminResource(id as string)));
            setResources(prev => prev.filter(r => !selectedIds.has(r.id)));
            setSelectedIds(new Set());
            showNotification(`${selectedIds.size} resources removed`, "success");
        } catch (e) {
            showNotification("Bulk delete failed", "error");
        }
    };

    return (
        <ManagementLayout
            title="Free Resources"
            description="Manage downloadable PDFs, guides, and member-only assets."
            addButtonText="Add Resource"
            onAdd={() => {
                setSelectedResource(null);
                setIsModalOpen(true);
            }}
            searchPlaceholder="Search resources..."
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
                    setSelectedResource(item as FreeResource);
                    setIsModalOpen(true);
                }}
                columns={[
                    {
                        header: 'Resource',
                        accessor: (item: FreeResource) => (
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-8 rounded bg-slate-50 overflow-hidden flex-shrink-0 border border-slate-100 flex items-center justify-center">
                                    {item.thumbnail ? (
                                        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                                    ) : (
                                        <FileText className="w-4 h-4 text-slate-300" />
                                    )}
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <span className="font-bold text-slate-900 truncate max-w-[200px]">{item.title}</span>
                                    <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                                        <Calendar size={10} />
                                        {new Date(item.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        )
                    },
                    {
                        header: 'Status',
                        accessor: (item: FreeResource) => (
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
                        header: 'Downloads',
                        accessor: (item: FreeResource) => (
                            <div className="flex items-center gap-2">
                                <Download size={12} className="text-blue-500" />
                                <span className="font-bold text-slate-900">{item.download_count}</span>
                            </div>
                        )
                    },
                    {
                        header: 'Actions',
                        accessor: (item: FreeResource) => (
                            <div className="flex items-center gap-1 justify-end">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (item.pdf_file) window.open(item.pdf_file, '_blank');
                                    }}
                                    className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                                    title="Preview PDF"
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
                data={loading ? [] : resources.filter(r => {
                    const search = searchTerm.toLowerCase();
                    return searchTerm === '' || r.title.toLowerCase().includes(search);
                })}
            />

            <AdminModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={selectedResource ? `Edit Resource` : "Add New Resource"}
                mode="drawer"
            >
                <ResourceForm
                    isLoading={isSaving}
                    initialData={selectedResource || undefined}
                    onSubmit={async (data) => {
                        setIsSaving(true);
                        try {
                            if (selectedResource?.id) {
                                const updated = await adminService.updateAdminResource(selectedResource.id, data);
                                setResources(prev => prev.map(r => r.id === selectedResource.id ? updated : r));
                                showNotification("Resource updated successfully", "success");
                            } else {
                                const created = await adminService.createAdminResource(data);
                                setResources(prev => [created, ...prev]);
                                showNotification("Resource added successfully", "success");
                            }
                            setIsModalOpen(false);
                        } catch (error) {
                            console.error("Failed to save resource:", error);
                            showNotification("Failed to save resource", "error");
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
                description={`Permanently remove "${selectedResource?.title}"?`}
                isDeleting={isDeleting}
            />
        </ManagementLayout>
    );
};
