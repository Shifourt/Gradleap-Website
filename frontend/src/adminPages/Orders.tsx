import React, { useState, useEffect } from 'react';
import { getAdminOrders, updateAdminOrder, deleteAdminOrder } from '../api/adminService';
import { Order } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { OrderStatusModal } from '../adminComponents/OrderStatusModal';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { CreditCard, User, Calendar, CheckCircle2, XCircle, Clock, Edit, Trash2, Phone } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

const mockOrders: Order[] = [
  { id: 'ORD-5001', student: 'Rahat Islam', item: 'Advanced React Patterns', amount: 4500, status: 'Completed', date: '2024-03-08' },
  { id: 'ORD-5002', student: 'Nusrat Jahan', item: 'Mastering React 19 (Book)', amount: 850, status: 'Pending', date: '2024-03-08' },
  { id: 'ORD-5003', student: 'Tanvir Ahmed', item: 'UI/UX Design Masterclass', amount: 2800, status: 'Completed', date: '2024-03-07' },
  { id: 'ORD-5004', student: 'Sadia Afrin', item: 'Python for Beginners (Book)', amount: 650, status: 'Failed', date: '2024-03-07' },
  { id: 'ORD-5005', student: 'Kamrul Hasan', item: 'Full Stack Web Dev', amount: 8500, status: 'Completed', date: '2024-03-06' },
];

export const Orders = () => {
  const { showNotification } = useNotification();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchOrders = async () => {
    try {
      const data = await getAdminOrders();
      setOrders(data);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      showNotification("Failed to fetch orders", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleEdit = (order: Order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (order: Order) => {
    setSelectedOrder(order);
    setDeleteModalOpen(true);
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (!window.confirm(`Delete ${selectedIds.size} records?`)) return;
    try {
      await Promise.all(Array.from(selectedIds).map(id => deleteAdminOrder(id as string)));
      setOrders(prev => prev.filter(o => !selectedIds.has(o.id)));
      setSelectedIds(new Set());
      showNotification(`${selectedIds.size} records removed`, "success");
    } catch (e) {
      showNotification("Bulk delete failed", "error");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedOrder?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminOrder(selectedOrder.id);
      setOrders(orders.filter(o => o.id !== selectedOrder.id));
      setDeleteModalOpen(false);
      showNotification("Order deleted successfully", "success");
    } catch (error) {
      console.error("Failed to delete order:", error);
      showNotification("Failed to delete order", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleStatusUpdate = async (newStatus: 'Completed' | 'Pending' | 'Failed') => {
    if (!selectedOrder?.id) return;
    setIsSaving(true);
    try {
      const updated = await updateAdminOrder(selectedOrder.id, { status: newStatus });
      setOrders(orders.map(o => o.id === selectedOrder.id ? updated : o));
      setIsModalOpen(false);
      showNotification(`Order status updated to ${newStatus}`, "success");
    } catch (error) {
      console.error("Failed to update order status:", error);
      showNotification("Failed to update status", "error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ManagementLayout
      title="Transactions"
      description="Track financial orders and course access."
      searchPlaceholder="Search order or student..."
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
        <select className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium">
          <option>All Status</option>
          <option>Completed</option>
          <option>Pending</option>
          <option>Failed</option>
        </select>
      }
    >
      <DataTable
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        onRowClick={handleEdit}
        columns={[
          { header: 'ID', accessor: 'id', className: 'font-mono text-[10px]' },
          {
            header: 'Student',
            accessor: (item) => (
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-slate-900">{item.student}</span>
                {item.student_phone && (
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                    <Phone className="w-2.5 h-2.5" />
                    <span>{item.student_phone}</span>
                  </div>
                )}
              </div>
            )
          },
          { header: 'Item', accessor: 'item', className: 'max-w-[150px] truncate' },
          {
            header: 'Amount',
            accessor: (item) => `৳ ${item.amount.toLocaleString()}`,
            className: 'font-bold text-slate-900'
          },
          {
            header: 'Status',
            accessor: (item) => (
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${item.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                item.status === 'Pending' ? 'bg-amber-50 text-amber-600' :
                  'bg-rose-50 text-rose-600'
                }`}>
                {item.status}
              </span>
            )
          },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteClick(item as Order);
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
        data={loading ? [] : orders.filter(o => 
          searchTerm === '' || 
          o.id.toString().toLowerCase().includes(searchTerm.toLowerCase()) || 
          o.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (o.student_phone || '').toLowerCase().includes(searchTerm.toLowerCase())
        )}
      />
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Update Order ${selectedOrder?.id}`}
        mode="drawer"
      >
        <OrderStatusModal
          currentStatus={selectedOrder?.status || 'Pending'}
          onSubmit={handleStatusUpdate}
          isLoading={isSaving}
        />
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Order"
        description={`Permanently delete order ${selectedOrder?.id}?`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
