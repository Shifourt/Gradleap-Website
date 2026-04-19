import React, { useState, useEffect } from 'react';
import {
  getAdminEnrollments,
  createAdminEnrollment,
  updateAdminEnrollment,
  deleteAdminEnrollment,
  toggleAdminEnrollmentRestriction
} from '../api/adminService';
import { Enrollment } from '../utils/adminTypes';
import { ManagementLayout } from '../adminComponents/ManagementLayout';
import { DataTable } from '../adminComponents/DataTable';
import { AdminModal } from '../adminComponents/AdminModal';
import { EnrollmentForm } from '../adminComponents/EnrollmentForm';
import { DeleteConfirmModal } from '../adminComponents/DeleteConfirmModal';
import { User, BookOpen, Calendar, CheckCircle2, Edit, Trash2, Lock, Unlock, Phone, Download } from 'lucide-react';
import { useNotification } from '../components/NotificationContext';

const exportToExcel = (data: Enrollment[]) => {
  const headers = [
    'Student Name',
    'Email',
    'Phone',
    'Item Type',
    'Item Name',
    'Date Enrolled',
    'Status',
    'Progress (%)'
  ];

  const rows = data.map(e => [
    e.student_name,
    e.student_email,
    e.student_phone || 'N/A',
    e.course ? 'Recorded Course' : e.batch ? 'Live Batch' : e.book ? 'Book' : 'N/A',
    e.course_name || e.batch_name || e.book_name || 'N/A',
    e.date_enrolled,
    e.status,
    e.progress_percentage || 0
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `enrollments_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};


export const Enrollments = () => {
  const { showNotification } = useNotification();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState<Enrollment | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemTypeFilter, setItemTypeFilter] = useState('ALL');
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [bookFilter, setBookFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Selection State for Bulk Actions
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

  const fetchEnrollments = async () => {
    try {
      const data = await getAdminEnrollments();
      setEnrollments(data);
    } catch (error) {
      console.error("Failed to fetch enrollments:", error);
      showNotification("Failed to fetch enrollments", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const handleAdd = () => {
    setSelectedEnrollment(null);
    setIsModalOpen(true);
  };

  const handleEdit = (enrollment: Enrollment) => {
    setSelectedEnrollment(enrollment);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (enrollment: Enrollment) => {
    setSelectedEnrollment(enrollment);
    setDeleteModalOpen(true);
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (!window.confirm(`Are you sure you want to delete ${selectedIds.size} enrollments?`)) return;
    
    setIsDeleting(true);
    try {
      await Promise.all(Array.from(selectedIds).map(id => deleteAdminEnrollment(id as string)));
      setEnrollments(prev => prev.filter(e => !selectedIds.has(e.id)));
      setSelectedIds(new Set());
      showNotification(`${selectedIds.size} enrollments deleted`, "success");
    } catch (error) {
      showNotification("Failed to complete bulk deletion", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedEnrollment?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminEnrollment(selectedEnrollment.id);
      setEnrollments(enrollments.filter(e => e.id !== selectedEnrollment.id));
      setDeleteModalOpen(false);
      showNotification("Enrollment deleted successfully", "success");
    } catch (error) {
      console.error("Failed to delete enrollment:", error);
      showNotification("Failed to delete enrollment", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFormSubmit = async (data: any) => {
    setIsSaving(true);
    try {
      if (selectedEnrollment?.id) {
        const updated = await updateAdminEnrollment(selectedEnrollment.id, data as unknown as Partial<Enrollment>);
        setEnrollments(enrollments.map(e => e.id === selectedEnrollment.id ? updated : e));
        showNotification("Enrollment updated successfully", "success");
      } else {
        const created = await createAdminEnrollment(data as unknown as Partial<Enrollment>);
        setEnrollments([created, ...enrollments]);
        showNotification("Enrollment created successfully", "success");
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save enrollment:", error);
      showNotification("Failed to save enrollment", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const filteredEnrollments = enrollments.filter(e => {
    const search = searchTerm.toLowerCase();
    const matchesSearch = searchTerm === '' || 
      e.student_name.toLowerCase().includes(search) ||
      e.student_email.toLowerCase().includes(search) ||
      (e.student_phone || '').toLowerCase().includes(search) ||
      (e.course_name || '').toLowerCase().includes(search) ||
      (e.batch_name || '').toLowerCase().includes(search) ||
      (e.book_name || '').toLowerCase().includes(search);

    const matchesType = itemTypeFilter === 'ALL' ||
      (itemTypeFilter === 'COURSE' && e.course) ||
      (itemTypeFilter === 'BATCH' && e.batch) ||
      (itemTypeFilter === 'BOOK' && e.book);

    const matchesCourse = courseFilter === 'ALL' || 
      (e.course === parseInt(courseFilter));

    const matchesBook = bookFilter === 'ALL' || (e.book === parseInt(bookFilter));

    const matchesStatus = statusFilter === 'ALL' || e.status === statusFilter;
    
    return matchesSearch && matchesType && matchesStatus && matchesCourse && matchesBook;
  });

  // Extract unique courses and books for filters
  const uniqueCourses = Array.from(new Map(
    enrollments
      .filter(e => e.course_name && e.course)
      .map(e => [e.course, { id: e.course, name: e.course_name }])
  ).values());

  const uniqueBooks = Array.from(new Map(
    enrollments
      .filter(e => e.book_name && e.book)
      .map(e => [e.book, { id: e.book, name: e.book_name }])
  ).values());

  // Reset sub-filters when primary type changes
  useEffect(() => {
    setCourseFilter('ALL');
    setBookFilter('ALL');
  }, [itemTypeFilter]);

  return (
    <ManagementLayout
      title="Enrollments"
      description="Manage student course enrollments."
      addButtonText="New Enrollment"
      onAdd={handleAdd}
      onDownload={() => exportToExcel(filteredEnrollments)}
      searchPlaceholder="Search by student or course..."
      onSearch={setSearchTerm}
      searchValue={searchTerm}
      bulkActions={selectedIds.size > 0 ? (
        <>
          <span className="text-[10px] font-black uppercase text-blue-400">{selectedIds.size} Selected</span>
          <div className="h-4 w-px bg-white/10" />
          <button 
            onClick={handleBulkDelete}
            className="flex items-center gap-1.5 text-[10px] font-black uppercase text-rose-400 hover:text-rose-300 px-2 py-1 rounded hover:bg-white/5 transition-colors"
          >
            <Trash2 size={12}/>
            Delete All
          </button>
        </>
      ) : null}
      filters={
        <>
          <select
            value={itemTypeFilter}
            onChange={(e) => setItemTypeFilter(e.target.value)}
            className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
          >
            <option value="ALL">All Item Types</option>
            <option value="COURSE">Recorded Course</option>
            <option value="BATCH">Live Batch</option>
            <option value="BOOK">Book</option>
          </select>

          {(itemTypeFilter === 'COURSE' || itemTypeFilter === 'BATCH' || itemTypeFilter === 'ALL') && uniqueCourses.length > 0 && (
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
            >
              <option value="ALL">All Courses</option>
              {uniqueCourses.map((c: any) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          )}

          {(itemTypeFilter === 'BOOK' || itemTypeFilter === 'ALL') && uniqueBooks.length > 0 && (
            <select
              value={bookFilter}
              onChange={(e) => setBookFilter(e.target.value)}
              className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
            >
              <option value="ALL">All Books</option>
              {uniqueBooks.map((b: any) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          )}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border-none rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
          >
            <option value="ALL">All Status</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>
        </>
      }
    >
      <DataTable
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        onRowClick={handleEdit}
        columns={[
          {
            header: 'Student',
            accessor: (item) => (
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-400" />
                  <span className="font-medium text-slate-900">{item.student_name}</span>
                </div>
                <div className="flex flex-col gap-0.5 mt-0.5">
                  <span className="text-[10px] text-slate-400 font-medium leading-none">{item.student_email}</span>
                  {item.student_phone && (
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium leading-none">
                      <Phone className="w-2.5 h-2.5" />
                      <span>{item.student_phone}</span>
                    </div>
                  )}
                </div>
              </div>
            )
          },
          {
            header: 'Item',
            accessor: (item) => (
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  <span className="text-slate-900 font-medium">
                    {item.course_name || item.batch_name || item.book_name || 'Unknown Item'}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                  {item.course ? 'Recorded Course' : item.batch ? 'Live Batch' : item.book ? 'Book' : 'N/A'}
                </span>
              </div>
            )
          },
          {
            header: 'Enrolled At',
            accessor: (item) => (
              <div className="flex items-center gap-2 text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
                <span>{item.date_enrolled}</span>
              </div>
            )
          },
          {
            header: 'Status',
            accessor: (item) => (
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                {item.status}
              </span>
            )
          },
          {
            header: 'Progress',
            accessor: (item) => (
              <div className="w-24">
                <div className="flex justify-between items-center mb-1 text-[8px] font-black uppercase text-slate-400 tracking-widest">
                  <span>{item.progress_percentage || 0}%</span>
                </div>
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${item.progress_percentage || 0}%` }}
                  />
                </div>
              </div>
            )
          },
          {
            header: 'Certificate',
            accessor: (item) => (
              <button
                onClick={async (e) => {
                  e.stopPropagation();
                  try {
                    const newStatus = !item.is_eligible_for_certificate;
                    await updateAdminEnrollment(item.id, { is_eligible_for_certificate: newStatus } as any);
                    setEnrollments(prev => prev.map(e => e.id === item.id ? { ...e, is_eligible_for_certificate: newStatus } : e));
                    showNotification(newStatus ? "Certificate approved!" : "Approval revoked.", "success");
                  } catch (error) {
                    showNotification("Failed to update status", "error");
                  }
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter transition-all ${item.is_eligible_for_certificate
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                    : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                  }`}
              >
                <CheckCircle2 size={12} strokeWidth={3} />
                {item.is_eligible_for_certificate ? 'Approved' : 'Approve'}
              </button>
            )
          },
          {
            header: 'Restriction',
            accessor: (item) => (
              <button
                onClick={async (e) => {
                  e.stopPropagation();
                  try {
                    const res = await toggleAdminEnrollmentRestriction(item.id);
                    setEnrollments(prev => prev.map(e => e.id === item.id ? { 
                      ...e, 
                      is_manually_unrestricted: res.is_manually_unrestricted,
                      is_manually_restricted: res.is_manually_restricted,
                      is_access_locked: res.is_access_locked 
                    } : e));
                    
                    let msg = "Switched to Auto-Restricted mode.";
                    if (res.is_manually_restricted) msg = "Enrollment FORCE LOCKED!";
                    if (res.is_manually_unrestricted) msg = "Enrollment FORCE UNLOCKED!";
                    
                    showNotification(msg, "success");
                  } catch (error) {
                    showNotification("Failed to toggle restriction", "error");
                  }
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter transition-all ${
                  item.is_manually_unrestricted
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                    : item.is_manually_restricted
                      ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20'
                      : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                }`}
                title={item.is_manually_restricted ? "Always Locked" : item.is_manually_unrestricted ? "Always Unrestricted" : "Automatic based on payments"}
              >
                {item.is_manually_unrestricted ? <Unlock size={12} /> : <Lock size={12} />}
                {item.is_manually_unrestricted ? 'Unrestricted' : item.is_manually_restricted ? 'Restricted' : 'Auto'}
              </button>
            )
          },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteClick(item as Enrollment);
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
        data={loading ? [] : filteredEnrollments}
      />
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedEnrollment ? "Edit Enrollment" : "Add New Enrollment"}
        mode="drawer"
      >
        <EnrollmentForm
          initialData={selectedEnrollment || undefined}
          onSubmit={handleFormSubmit}
          isLoading={isSaving}
        />
      </AdminModal>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Enrollment"
        description={`Are you sure you want to delete this enrollment for ${selectedEnrollment?.student_name}? Action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
