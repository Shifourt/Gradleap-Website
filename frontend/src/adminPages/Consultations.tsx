import React, { useState, useEffect } from 'react';
import { getAdminConsultations, updateAdminConsultation, deleteAdminConsultation } from '../api/adminService';
import { Consultation } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { ConsultationStatusModal } from '../adminComponents/ConsultationStatusModal';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { User, Calendar, Clock, Phone, Mail, Edit, Trash2 } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

export const Consultations = () => {
  const { showNotification } = useNotification();
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedConsultation, setSelectedConsultation] = useState<Consultation | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchConsultations = async () => {
    try {
      const data = await getAdminConsultations();
      setConsultations(data);
    } catch (error) {
      console.error("Failed to fetch consultations:", error);
      showNotification("Failed to fetch consultations", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConsultations();
  }, []);

  const handleEdit = (consultation: Consultation) => {
    setSelectedConsultation(consultation);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (consultation: Consultation) => {
    setSelectedConsultation(consultation);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedConsultation?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminConsultation(selectedConsultation.id);
      setConsultations(consultations.filter(c => c.id !== selectedConsultation.id));
      setDeleteModalOpen(false);
      showNotification("Consultation deleted successfully", "success");
    } catch (error) {
      console.error("Failed to delete consultation:", error);
      showNotification("Failed to delete consultation", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleStatusUpdate = async (newStatus: 'Scheduled' | 'Completed' | 'Cancelled' | 'NEW' | 'CONTACTED' | 'CLOSED') => {
    if (!selectedConsultation?.id) return;
    setIsSaving(true);
    try {
      const updated = await updateAdminConsultation(selectedConsultation.id, { status: newStatus });
      setConsultations(consultations.map(c => c.id === selectedConsultation.id ? updated : c));
      setIsModalOpen(false);
      showNotification(`Consultation updated to ${newStatus}`, "success");
    } catch (error) {
      console.error("Failed to update consultation status:", error);
      showNotification("Failed to update status", "error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ManagementLayout
      title="Consultations"
      description="Manage 1-on-1 student consultation requests."
      searchPlaceholder="Search by student or topic..."
    >
      <DataTable
        columns={[
          {
            header: 'Student',
            accessor: (item) => (
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-400" />
                  <span className="font-medium text-slate-900">{item.student}</span>
                </div>
                {item.email && (
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <Mail className="w-3 h-3" />
                    <span>{item.email}</span>
                  </div>
                )}
                {item.phone && (
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <Phone className="w-3 h-3" />
                    <span>{item.phone}</span>
                  </div>
                )}
              </div>
            )
          },
          { header: 'Topic', accessor: 'topic' },
          {
            header: 'Schedule',
            accessor: (item) => (
              <div className="flex flex-col text-xs">
                <div className="flex items-center gap-1 text-slate-600">
                  <Calendar className="w-3 h-3" />
                  <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-1 text-slate-400 mt-0.5">
                  <Clock className="w-3 h-3" />
                  <span>{item.time}</span>
                </div>
              </div>
            )
          },
          {
            header: 'Status',
            accessor: (item) => (
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.status === 'Scheduled' ? 'bg-blue-50 text-blue-600' :
                item.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                  'bg-slate-100 text-slate-500'
                }`}>
                {item.status}
              </span>
            )
          },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-2 justify-end">
                <button
                  onClick={() => handleEdit(item as Consultation)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteClick(item as Consultation)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : consultations}
      />
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Update Consultation ${selectedConsultation?.id}`}
      >
        <ConsultationStatusModal
          currentStatus={selectedConsultation?.status || 'Scheduled'}
          onSubmit={handleStatusUpdate}
          isLoading={isSaving}
        />
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Consultation"
        description={`Are you sure you want to delete consultation ${selectedConsultation?.id}? Action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
