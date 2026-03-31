import { AdminEnrollmentModal } from './CourseDetails/Modals/AdminEnrollmentModal';

export const Enrollments = () => {
  const { showNotification } = useNotification();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState<Enrollment | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchEnrollments = async () => {
    try {
      const data = await getAdminEnrollments();
      setEnrollments(data);
    } catch (error) {
      console.error("Failed to fetch enrollments:", error);
      showNotification("Failed to load enrollment data", "error");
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

  const handleDeleteClick = (enrollment: Enrollment) => {
    setSelectedEnrollment(enrollment);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedEnrollment?.id) return;
    setIsDeleting(true);
    try {
      await deleteAdminEnrollment(selectedEnrollment.id);
      setEnrollments(prev => prev.filter(e => e.id !== selectedEnrollment.id));
      setDeleteModalOpen(false);
      showNotification("Enrollment successfully removed.", "success");
    } catch (error) {
      showNotification("Failed to delete enrollment", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFormSubmit = async (data: any) => {
    setIsSaving(true);
    try {
      await createAdminEnrollment(data);
      await fetchEnrollments();
      showNotification("Student enrolled successfully!", "success");
      setIsModalOpen(false);
    } catch (error) {
       showNotification("Enrollment failed. Maybe student is already enrolled?", "error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ManagementLayout
      title="Access Control"
      description="Manage student access to courses, recorded content, and digital assets."
      addButtonText="Enroll Student"
      onAdd={handleAdd}
      searchPlaceholder="Search by student or content name..."
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
      <DataTable
        columns={[
          {
            header: 'Student Profile',
            accessor: (item) => (
              <div className="flex items-center gap-3 py-1">
                <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-black text-xs ring-2 ring-white dark:ring-slate-800 shadow-sm">
                  {item.student[0]}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900 dark:text-white leading-tight">{item.student}</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">ID: {item.user?.toString().substring(0,8)}</span>
                </div>
              </div>
            )
          },
          {
            header: 'Access Content',
            accessor: (item) => (
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    {item.course_name || item.batch_name || item.book_name || "Unknown Item"}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                   <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                     item.batch_name ? 'bg-amber-100 text-amber-600' : 
                     item.book_name ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'
                   }`}>
                     {item.batch_name ? 'Cohort' : item.book_name ? 'Asset' : 'Self-Paced'}
                   </span>
                </div>
              </div>
            )
          },
          {
            header: 'Enrolled On',
            accessor: (item) => (
              <div className="flex items-center gap-2 text-slate-500 font-medium">
                <Calendar className="w-3.5 h-3.5" />
                <span>{item.date}</span>
              </div>
            )
          },
          {
            header: 'Learning Progress',
            accessor: (item) => (
              <div className="w-32">
                <div className="flex justify-between items-center mb-1 text-[9px] font-black uppercase text-slate-400 tracking-widest px-1">
                  <span>{item.progress_percentage || 0}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800">
                   <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-1000" 
                    style={{ width: `${item.progress_percentage || 0}%` }}
                  />
                </div>
              </div>
            )
          },
          {
            header: 'Certification',
            accessor: (item) => (
              <button
                onClick={async (e) => {
                  e.stopPropagation();
                  try {
                    const newStatus = !item.is_eligible_for_certificate;
                    await updateAdminEnrollment(item.id, { is_eligible_for_certificate: newStatus } as any);
                    setEnrollments(prev => prev.map(e => e.id === item.id ? { ...e, is_eligible_for_certificate: newStatus } : e));
                    showNotification(newStatus ? "Course completion approved!" : "Approval revoked.", "success");
                  } catch (error) {
                    showNotification("Failed to update status", "error");
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all ${
                  item.is_eligible_for_certificate 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <CheckCircle2 size={12} strokeWidth={3} />
                {item.is_eligible_for_certificate ? 'Ready' : 'Grant'}
              </button>
            )
          },
          {
            header: 'Actions',
            accessor: (item) => (
              <div className="flex items-center gap-1 justify-end">
                <button
                  onClick={() => handleDeleteClick(item as Enrollment)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all"
                  title="Remove Access"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
            className: 'text-right'
          }
        ]}
        data={loading ? [] : enrollments}
      />
      </div>

      {isModalOpen && (
        <AdminEnrollmentModal
          isLoading={isSaving}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleFormSubmit}
        />
      )}

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Revoke Student Access"
        description={`Are you sure you want to remove ${selectedEnrollment?.student}'s access to this content? This action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </ManagementLayout>
  );
};
