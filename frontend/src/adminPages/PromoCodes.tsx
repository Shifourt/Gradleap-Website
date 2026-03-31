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
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest"><CheckCircle2 className="w-3 h-3" /> Active</span>;
      case 'Upcoming':
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest"><Clock className="w-3 h-3" /> Upcoming</span>;
      case 'Expired':
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-50 text-rose-600 text-[10px] font-black uppercase tracking-widest"><XCircle className="w-3 h-3" /> Expired</span>;
      case 'Limit Reached':
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 text-amber-600 text-[10px] font-black uppercase tracking-widest"><Users className="w-3 h-3" /> Limit Reached</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest">Inactive</span>;
    }
  };

  return (
    <ManagementLayout
      title="Promo Codes"
      description="Create and manage discount coupons for your courses and books."
      addButtonText="Create New Code"
      onAdd={handleAdd}
      searchPlaceholder="Search by code..."
    >
      <DataTable
        columns={[
          {
            header: 'Promo Code',
            accessor: (item) => (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-600">
                  <Ticket className="w-5 h-5 transition-transform hover:scale-110" />
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-slate-900 uppercase tracking-wider">{item.code}</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">
                    {(item.courses?.length || 0) + (item.books?.length || 0) === 0 ? 'Sitewide' : 'Selected Items'}
                  </span>
                </div>
              </div>
            )
          },
          {
            header: 'Discount',
            accessor: (item) => (
              <div className="flex items-center gap-2">
                 <div className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600 text-xs font-black ring-1 ring-rose-100">
                   {item.discount_type === 'PERCENTAGE' ? (
                     <span className="flex items-center gap-1"><Percent className="w-3 h-3" /> {item.discount_value}%</span>
                   ) : (
                     <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> {item.discount_value}</span>
                   )}
                 </div>
              </div>
            )
          },
          {
            header: 'Usage',
            accessor: (item) => (
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-slate-600 font-bold text-xs uppercase tracking-tighter">
                  <Users className="w-3 h-3" />
                  <span>{item.usage_count} / {item.usage_limit || '∞'}</span>
                </div>
                {item.usage_limit && (
                  <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-500" 
                      style={{ width: `${Math.min(100, (item.usage_count / item.usage_limit) * 100)}%` }} 
                    />
                  </div>
                )}
              </div>
            )
          },
          {
            header: 'Validity',
            accessor: (item) => (
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-tight">
                  <Calendar className="w-3 h-3" />
                  <span>Until {new Date(item.valid_to).toLocaleDateString()}</span>
                </div>
                {getStatusBadge(item.status)}
              </div>
            )
          },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-2 justify-end">
                <button
                  onClick={() => handleEdit(item as Coupon)}
                  className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                >
                  <Edit className="w-4.5 h-4.5" />
                </button>
                <button
                  onClick={() => handleDeleteClick(item as Coupon)}
                  className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : coupons}
      />
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedCoupon ? "Modify Promo Code" : "Create Promo Code"}
        maxWidth="4xl"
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
        title="Burn Promo Code"
        description={`Are you sure you want to delete the code "${selectedCoupon?.code}"? This will immediately stop users from claiming this discount.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
