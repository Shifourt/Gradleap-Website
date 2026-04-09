import React, { useState, useEffect } from 'react';
import {
  getAdminCoupons,
  createAdminCoupon,
  updateAdminCoupon,
  deleteAdminCoupon
} from '../api/adminService';
import { Coupon } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { CouponForm } from '../adminComponents/CouponForm';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { Ticket, Percent, DollarSign, Calendar, Users, Edit, Trash2, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

export const PromoCodes = () => {
  const { showNotification } = useNotification();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchCoupons = async () => {
    try {
      const data = await getAdminCoupons();
      setCoupons(data);
    } catch (error) {
      console.error("Failed to fetch coupons:", error);
      showNotification("Failed to fetch coupons", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleAdd = () => {
    setSelectedCoupon(null);
    setIsModalOpen(true);
  };

  const handleEdit = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    setDeleteModalOpen(true);
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (!window.confirm(`Delete ${selectedIds.size} codes?`)) return;
    try {
      await Promise.all(Array.from(selectedIds).map(id => deleteAdminCoupon(String(id))));
      setCoupons(prev => prev.filter(c => !selectedIds.has(c.id)));
      setSelectedIds(new Set());
      showNotification(`${selectedIds.size} codes removed`, "success");
    } catch (e) {
      showNotification("Bulk delete failed", "error");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedCoupon?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminCoupon(selectedCoupon.id);
      setCoupons(coupons.filter(c => c.id !== selectedCoupon.id));
      setDeleteModalOpen(false);
      showNotification("Promo code deleted successfully", "success");
    } catch (error) {
      console.error("Failed to delete coupon:", error);
      showNotification("Failed to delete promo code", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFormSubmit = async (data: Partial<Coupon>) => {
    setIsSaving(true);
    try {
      if (selectedCoupon?.id) {
        const updated = await updateAdminCoupon(selectedCoupon.id, data);
        setCoupons(coupons.map(c => c.id === selectedCoupon.id ? updated : c));
        showNotification("Promo code updated successfully", "success");
      } else {
        const created = await createAdminCoupon(data);
        setCoupons([created, ...coupons]);
        showNotification("Promo code published successfully", "success");
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save coupon:", error);
      showNotification("Failed to save promo code", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest">Active</span>;
      case 'Expired':
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-rose-50 text-rose-600 text-[10px] font-black uppercase tracking-widest">Expired</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest">{status}</span>;
    }
  };

  return (
    <ManagementLayout
      title="Promo Codes"
      description="Manage discount coupons."
      addButtonText="Create New Code"
      onAdd={handleAdd}
      searchPlaceholder="Search by code..."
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
        onRowClick={(item) => handleEdit(item as Coupon)}
        columns={[
          {
            header: 'Promo Code',
            accessor: (item) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-blue-600/10 flex items-center justify-center text-blue-600">
                  <Ticket className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900 uppercase">{item.code}</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">
                    {(item.courses?.length || 0) + (item.books?.length || 0) === 0 ? 'Sitewide' : 'Selected'}
                  </span>
                </div>
              </div>
            )
          },
          {
            header: 'Discount',
            accessor: (item) => (
              <div className="px-2 py-0.5 rounded bg-rose-50 text-rose-600 text-[10px] font-black border border-rose-100 w-fit">
                {item.discount_type === 'PERCENTAGE' ? `${item.discount_value}%` : `৳${item.discount_value}`}
              </div>
            )
          },
          {
            header: 'Usage',
            accessor: (item) => (
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                {item.usage_count} / {item.usage_limit || '∞'} Used
              </span>
            )
          },
          {
            header: 'Status',
            accessor: (item) => getStatusBadge(item.status)
          },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteClick(item as Coupon);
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
        data={loading ? [] : coupons.filter(c => searchTerm === '' || c.code.toLowerCase().includes(searchTerm.toLowerCase()))}
      />
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedCoupon ? "Modify Promo Code" : "Create Promo Code"}
        mode="drawer"
      >
        <CouponForm
          initialData={selectedCoupon || undefined}
          onSubmit={handleFormSubmit}
          isLoading={isSaving}
        />
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Promo Code"
        description={`Permanently remove code "${selectedCoupon?.code}"?`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
