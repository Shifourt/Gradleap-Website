import React, { useState, useEffect } from 'react';
import { getAdminOrders, updateAdminOrder, deleteAdminOrder } from '../api/adminService';
import { Order } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { OrderStatusModal } from '../adminComponents/OrderStatusModal';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { CreditCard, User, Calendar, CheckCircle2, XCircle, Clock, Edit, Trash2 } from 'lucide-react';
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
      title="Orders & Enrollments"
      description="Track all financial transactions and student enrollments."
      searchPlaceholder="Search by Order ID or student name..."
      filters={
        <select className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all">
          <option>All Status</option>
          <option>Completed</option>
          <option>Pending</option>
          <option>Failed</option>
        </select>
      }
    >
      <DataTable
        columns={[
          { header: 'Order ID', accessor: 'id', className: 'font-mono text-xs' },
          {
            header: 'Student',
            accessor: (item) => (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <span className="font-medium text-slate-900">{item.student}</span>
              </div>
            )
          },
          { header: 'Item', accessor: 'item', className: 'max-w-[200px] truncate' },
          {
            header: 'Amount',
            accessor: (item) => `৳ ${item.amount.toLocaleString()}`,
            className: 'font-semibold text-slate-900'
          },
          {
            header: 'Status',
            accessor: (item) => (
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                item.status === 'Pending' ? 'bg-amber-50 text-amber-600' :
                  'bg-rose-50 text-rose-600'
                }`}>
                {item.status === 'Completed' ? <CheckCircle2 className="w-3 h-3" /> :
                  item.status === 'Pending' ? <Clock className="w-3 h-3" /> :
                    <XCircle className="w-3 h-3" />}
                {item.status}
              </span>
            )
          },
          { header: 'Date', accessor: 'date', className: 'text-xs' },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={() => handleEdit(item as Order)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteClick(item as Order)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : orders}
      />
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Update Order ${selectedOrder?.id}`}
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
        description={`Are you sure you want to delete order ${selectedOrder?.id}? This will not automatically refund the student. Action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
