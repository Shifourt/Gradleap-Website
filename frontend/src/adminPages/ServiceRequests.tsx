import React, { useState, useEffect } from 'react';
import { getAdminServiceRequests, updateAdminServiceRequest, deleteAdminServiceRequest } from '../api/adminService';
import { ServiceRequest } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { User, Mail, Phone, Calendar, Trash2, Edit2, CheckCircle, Clock, AlertCircle, FileText } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

export const ServiceRequests = () => {
    const { showNotification } = useNotification();
    const [requests, setRequests] = useState<ServiceRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [serviceTypeFilter, setServiceTypeFilter] = useState('ALL');
    const [statusFilter, setStatusFilter] = useState('ALL');
    
    // UI State
    const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const fetchRequests = async () => {
        try {
            setLoading(true);
            const data = await getAdminServiceRequests();
            setRequests(data);
        } catch (error) {
            console.error("Failed to fetch service requests:", error);
            showNotification("Failed to load requests", "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleUpdateStatus = async (newStatus: ServiceRequest['status']) => {
        if (!selectedRequest) return;
        setIsSaving(true);
        try {
            const updated = await updateAdminServiceRequest(selectedRequest.id, { status: newStatus });
            setRequests(requests.map(r => r.id === selectedRequest.id ? updated : r));
            showNotification(`Status updated to ${newStatus}`, "success");
            setIsUpdateModalOpen(false);
        } catch (error) {
            showNotification("Failed to update status", "error");
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!selectedRequest) return;
        setIsDeleting(true);
        try {
            await deleteAdminServiceRequest(selectedRequest.id);
            setRequests(requests.filter(r => r.id !== selectedRequest.id));
            showNotification("Request deleted successfully", "success");
            setIsDeleteModalOpen(false);
        } catch (error) {
            showNotification("Failed to delete request", "error");
        } finally {
            setIsDeleting(false);
        }
    };

    const getServiceLabel = (type: string) => {
        switch(type) {
            case 'cv': return 'CV Writing';
            case 'cover-letter': return 'Cover Letter';
            case 'portfolio': return 'Portfolio';
            case 'sop': return 'SOP / Personal Statement';
            case 'video-resume': return 'Video Resume';
            case 'corporate-training': return 'Corporate Training';
            default: return type.toUpperCase();
        }
    };

    return (
        <ManagementLayout
            title="Service Requests"
            description="Manage CV, Portfolio, and SOP service requests from students."
            searchPlaceholder="Search by name or email..."
            filters={
                <>
                    <select
                        value={serviceTypeFilter}
                        onChange={(e) => setServiceTypeFilter(e.target.value)}
                        className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                    >
                        <option value="ALL">All Services</option>
                        <option value="cv">CV Writing</option>
                        <option value="cover-letter">Cover Letter</option>
                        <option value="portfolio">Portfolio</option>
                        <option value="sop">SOP / Personal Statement</option>
                        <option value="video-resume">Video Resume</option>
                        <option value="corporate-training">Corporate Training</option>
                    </select>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                    >
                        <option value="ALL">All Status</option>
                        <option value="NEW">New</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                    </select>
                </>
            }
        >
            <DataTable
                columns={[
                    {
                        header: 'Applicant',
                        accessor: (item: ServiceRequest) => (
                            <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4 text-slate-400" />
                                    <span className="font-bold text-slate-900">{item.name}</span>
                                </div>
                                <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                                    <Mail className="w-3 h-3" />
                                    <span>{item.email}</span>
                                </div>
                                {item.phone && (
                                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                                        <Phone className="w-3 h-3" />
                                        <span>{item.phone}</span>
                                    </div>
                                )}
                            </div>
                        )
                    },
                    {
                        header: 'Service Type',
                        accessor: (item: ServiceRequest) => (
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 bg-primary/5 text-primary rounded-lg">
                                    <FileText className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-tight text-slate-700">
                                    {getServiceLabel(item.service_type)}
                                </span>
                            </div>
                        )
                    },
                    {
                        header: 'Status',
                        accessor: (item: ServiceRequest) => {
                            const styles = {
                                NEW: 'bg-amber-50 text-amber-600 border-amber-100',
                                IN_PROGRESS: 'bg-blue-50 text-blue-600 border-blue-100',
                                COMPLETED: 'bg-emerald-50 text-emerald-600 border-emerald-100'
                            };
                            const icons = {
                                NEW: AlertCircle,
                                IN_PROGRESS: Clock,
                                COMPLETED: CheckCircle
                            };
                            const Icon = icons[item.status];
                            return (
                                <span className={`flex items-center gap-1.5 w-fit px-2.5 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest ${styles[item.status]}`}>
                                    <Icon className="w-3 h-3" />
                                    {item.status.replace('_', ' ')}
                                </span>
                            );
                        }
                    },
                    {
                        header: 'Received',
                        accessor: (item: ServiceRequest) => (
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                <Calendar className="w-3 h-3" />
                                <span>{new Date(item.created_at).toLocaleDateString()}</span>
                            </div>
                        )
                    },
                    {
                        header: 'Actions',
                        accessor: (item: ServiceRequest) => (
                            <div className="flex items-center justify-end gap-2">
                                <button
                                    onClick={() => { setSelectedRequest(item); setIsUpdateModalOpen(true); }}
                                    className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-all"
                                >
                                    <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => { setSelectedRequest(item); setIsDeleteModalOpen(true); }}
                                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ),
                        className: 'text-right'
                    }
                ]}
                data={loading ? [] : requests.filter(r => {
                    const matchesType = serviceTypeFilter === 'ALL' || r.service_type === serviceTypeFilter;
                    const matchesStatus = statusFilter === 'ALL' || r.status === statusFilter;
                    return matchesType && matchesStatus;
                })}
            />

            {/* --- Modals --- */}
            <AdminModal
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                title="Update Request Status"
            >
                <div className="p-6">
                    <div className="mb-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Message from {selectedRequest?.name}</h4>
                        <p className="text-sm text-slate-600 italic">"{selectedRequest?.message || 'No message provided.'}"</p>
                    </div>

                    <div className="space-y-3">
                        <label className="text-[11px] font-black uppercase tracking-widest text-slate-500">Select New Status</label>
                        <div className="grid grid-cols-1 gap-2">
                            {(['NEW', 'IN_PROGRESS', 'COMPLETED'] as const).map(status => (
                                <button
                                    key={status}
                                    disabled={isSaving}
                                    onClick={() => handleUpdateStatus(status)}
                                    className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                                        selectedRequest?.status === status 
                                        ? 'border-primary bg-primary/5 text-primary' 
                                        : 'border-slate-50 bg-slate-50 text-slate-500 hover:border-slate-200'
                                    }`}
                                >
                                    <span className="font-black text-xs">{status.replace('_', ' ')}</span>
                                    {selectedRequest?.status === status && <CheckCircle className="w-4 h-4" />}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </AdminModal>

            <DeleteConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDelete}
                isDeleting={isDeleting}
                title="Delete Service Request"
                description={`Are you sure you want to delete the request from ${selectedRequest?.name}? This action cannot be undone.`}
            />
        </ManagementLayout>
    );
};
