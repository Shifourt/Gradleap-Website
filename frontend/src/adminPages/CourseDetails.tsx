import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LayoutGrid, Users, Info } from 'lucide-react';
import { adminService } from '../api/adminService';
import { Course, Module, Lesson, Batch, LiveSession } from '../utils/adminTypes';
import { useNotification } from '../components/NotificationContext';

// Sub-components
import { CourseHeader } from './CourseDetails/CourseHeader';
import { CurriculumTab } from './CourseDetails/CurriculumTab';
import { BatchesTab } from './CourseDetails/BatchesTab';
import { DescriptionTab } from './CourseDetails/DescriptionTab';

// Modals (DE-LAZIED for instant visibility)
import { ModuleModal } from './CourseDetails/Modals/ModuleModal';
import { LessonModal } from './CourseDetails/Modals/LessonModal';
import { BatchModal } from './CourseDetails/Modals/BatchModal';
import { LiveSessionModal } from './CourseDetails/Modals/LiveSessionModal';

export const CourseDetails: React.FC = () => {
    const { showNotification } = useNotification();
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [course, setCourse] = useState<(Course & { modules: Module[], batches: Batch[] }) | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'curriculum' | 'batches' | 'description'>('curriculum');
    const [expandedModules, setExpandedModules] = useState<string[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Modal States
    const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
    const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);
    const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
    const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);

    // Edit States
    const [isEditingModule, setIsEditingModule] = useState(false);
    const [isEditingLesson, setIsEditingLesson] = useState(false);
    const [isEditingBatch, setIsEditingBatch] = useState(false);
    const [isEditingSession, setIsEditingSession] = useState(false);

    // Selected Item States
    const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
    const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
    const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);
    const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);

    // Form Data States
    const [moduleData, setModuleData] = useState({ title: '', order: 0, description: '' });
    const [lessonData, setLessonData] = useState({
        title: '', slug: '', order: 1, lesson_type: 'VIDEO' as const,
        video_duration: '', is_preview: false, video_url: '',
        live_link: '', document_file: null as File | null,
        quiz_duration: 0, quiz_pass_percentage: 50, total_questions: 0,
        content: ''
    });
    const [batchData, setBatchData] = useState({
        name: '', start_date: '', end_date: '',
        enrollment_start_date: '', enrollment_end_date: '',
        capacity: 20, price: 0,
        allow_installments: false,
        installment_count: 1,
        installment_duration_days: 30,
        installment_total_price: 0
    });
    const [sessionData, setSessionData] = useState({
        title: '', date: '', start_time: '', end_time: '',
        meeting_link: '', recording_url: '', description: '',
        session_type: 'LIVE' as 'LIVE' | 'DOCUMENT' | 'QUIZ',
        document_file: null as File | null | string,
        quiz: '',
        quiz_duration: 0,
        quiz_pass_percentage: 50,
        total_questions: 0,
        order: 0
    });

    useEffect(() => {
        if (id) fetchCourseDetails();
    }, [id]);

    const fetchCourseDetails = async () => {
        try {
            setLoading(true);
            const data = await adminService.getAdminCourseDetails(id!);
            setCourse(data);
            if (data.modules?.length > 0) setExpandedModules([data.modules[0].id]);
        } catch (error) {
            console.error('Error fetching course:', error);
            showNotification('Failed to fetch course details', 'error');
        } finally {
            setLoading(false);
        }
    };

    const toggleModule = (moduleId: string) => {
        setExpandedModules(prev => {
            const isExpanded = prev.includes(moduleId);
            if (isExpanded) {
                return prev.filter(id => id !== moduleId);
            } else {
                return [...prev, moduleId];
            }
        });
    };

    const resetLessonForm = () => {
        setLessonData({
            title: '', slug: '', order: (course?.modules.find(m => m.id === selectedModuleId)?.lessons?.length || 0) + 1,
            lesson_type: 'VIDEO', video_duration: '', is_preview: false, video_url: '',
            live_link: '', document_file: null, quiz_duration: 0, quiz_pass_percentage: 50,
            total_questions: 0, content: ''
        });
    };

    const resetSessionForm = () => {
        setSessionData({
            title: '', date: '', start_time: '', end_time: '',
            meeting_link: '', recording_url: '', description: '',
            session_type: 'LIVE',
            document_file: null,
            quiz: '',
            quiz_duration: 0,
            quiz_pass_percentage: 50,
            total_questions: 0,
            order: 0
        });
    };

    // --- Module Handlers ---
    const handleAddModule = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            const nextOrder = moduleData.order || (course?.modules?.length || 0) + 1;
            const newModule = await adminService.createAdminModule(id!, { ...moduleData, order: nextOrder });
            setCourse(prev => prev ? { ...prev, modules: [...(prev.modules || []), { ...newModule, lessons: [] }] } : null);
            setIsModuleModalOpen(false);
            setModuleData({ title: '', order: 0, description: '' });
            showNotification('Module added successfully', 'success');
        } catch (error: any) {
            console.error('Module Add Error:', error);
            showNotification(error.response?.data?.message || 'Failed to add module', 'error');
        } finally { setIsSubmitting(false); }
    };

    const handleUpdateModule = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedModuleId) {
            showNotification('Error: Module reference lost. Please refresh.', 'error');
            return;
        }
        try {
            setIsSubmitting(true);
            const updated = await adminService.updateAdminModule(selectedModuleId, { ...moduleData, course: parseInt(id!) });
            setCourse(prev => prev ? {
                ...prev,
                modules: prev.modules.map(m => m.id === selectedModuleId ? { ...m, ...updated } : m)
            } : null);
            setIsModuleModalOpen(false);
            setIsEditingModule(false);
            showNotification('Module updated successfully', 'success');
        } catch (error: any) {
            console.error('Module Update Error:', error);
            showNotification(error.response?.data?.message || 'Failed to update module', 'error');
        } finally { setIsSubmitting(false); }
    };

    const handleDeleteModule = async (moduleId: string) => {
        if (!window.confirm('Are you sure you want to delete this module and all its lessons?')) return;
        try {
            await adminService.deleteAdminModule(moduleId);
            setCourse(prev => prev ? { ...prev, modules: prev.modules.filter(m => m.id !== moduleId) } : null);
            showNotification('Module deleted successfully', 'success');
        } catch (error) {
            console.error(error);
            showNotification('Failed to delete module', 'error');
        }
    };

    // --- Lesson Handlers ---
    const handleAddLesson = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            const formData = new FormData();
            Object.entries(lessonData).forEach(([key, value]) => {
                if (value !== null) formData.append(key, value instanceof File ? value : String(value));
            });
            formData.append('module', selectedModuleId!);

            const newLesson = await adminService.createAdminLesson(selectedModuleId!, formData);
            setCourse(prev => prev ? {
                ...prev,
                modules: prev.modules.map(m => m.id === selectedModuleId ? { ...m, lessons: [...(m.lessons || []), newLesson] } : m)
            } : null);
            setIsLessonModalOpen(false);
            resetLessonForm();
            showNotification('Lesson added successfully', 'success');
        } catch (error) {
            console.error(error);
            showNotification('Failed to add lesson', 'error');
        } finally { setIsSubmitting(false); }
    };

    const handleUpdateLesson = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            const formData = new FormData();
            Object.entries(lessonData).forEach(([key, value]) => {
                if (value === null || value === undefined) return;
                
                // Special handling for files: Only append if it's a real File object
                if (key === 'document_file') {
                    if (value instanceof File) {
                        formData.append(key, value);
                    }
                    // If it's a string (URL) or null, we don't append it to avoid backend validation issues
                    return;
                }
                
                formData.append(key, value instanceof File ? value : String(value));
            });
            if (selectedModuleId) formData.append('module', selectedModuleId);

            const updated = await adminService.updateAdminLesson(selectedLessonId!, formData);
            setCourse(prev => prev ? {
                ...prev,
                modules: prev.modules.map(m => ({
                    ...m,
                    lessons: m.lessons?.map(l => l.id === selectedLessonId ? updated : l)
                }))
            } : null);
            setIsLessonModalOpen(false);
            setIsEditingLesson(false);
            showNotification('Lesson updated successfully', 'success');
        } catch (error) {
            console.error(error);
            showNotification('Failed to update lesson', 'error');
        } finally { setIsSubmitting(false); }
    };

    const handleDeleteLesson = async (moduleId: string, lessonId: string) => {
        if (!window.confirm('Delete this lesson?')) return;
        try {
            await adminService.deleteAdminLesson(lessonId);
            setCourse(prev => prev ? {
                ...prev,
                modules: prev.modules.map(m => m.id === moduleId ? { ...m, lessons: m.lessons?.filter(l => l.id !== lessonId) } : m)
            } : null);
            showNotification('Lesson deleted successfully', 'success');
        } catch (error) {
            console.error(error);
            showNotification('Failed to delete lesson', 'error');
        }
    };

    // --- Batch Handlers ---
    const handleAddBatch = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            const newBatch = await adminService.createAdminBatch(id!, batchData);
            setCourse(prev => prev ? { ...prev, batches: [...(prev.batches || []), { ...newBatch, live_sessions: [] }] } : null);
            setIsBatchModalOpen(false);
            showNotification('Batch added successfully', 'success');
        } catch (error: any) {
            console.error('Batch Add Error:', error);
            showNotification(error.response?.data?.message || 'Failed to add batch', 'error');
        } finally { setIsSubmitting(false); }
    };

    const handleUpdateBatch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedBatchId) {
            showNotification('Error: Batch reference lost. Please refresh.', 'error');
            return;
        }
        try {
            setIsSubmitting(true);
            const updated = await adminService.updateAdminBatch(selectedBatchId, { ...batchData, course: parseInt(id!) });
            setCourse(prev => prev ? {
                ...prev,
                batches: prev.batches.map(b => b.id === selectedBatchId ? { ...b, ...updated } : b)
            } : null);
            setIsBatchModalOpen(false);
            setIsEditingBatch(false);
            showNotification('Batch updated successfully', 'success');
        } catch (error: any) {
            console.error('Batch Update Error:', error);
            showNotification(error.response?.data?.message || 'Failed to update batch', 'error');
        } finally { setIsSubmitting(false); }
    };

    const handleDeleteBatch = async (batchId: string) => {
        if (!window.confirm('Delete this batch?')) return;
        try {
            await adminService.deleteAdminBatch(batchId);
            setCourse(prev => prev ? { ...prev, batches: prev.batches.filter(b => b.id !== batchId) } : null);
            showNotification('Batch deleted successfully', 'success');
        } catch (error) {
            console.error(error);
            showNotification('Failed to delete batch', 'error');
        }
    };

    // --- Session Handlers ---
    const handleAddSession = async (e: any) => {
        // e can be Event or FormData from our Modal
        const data = e instanceof FormData ? e : sessionData;
        try {
            setIsSubmitting(true);
            const newSession = await adminService.createAdminLiveSession(selectedBatchId!, data);
            setCourse(prev => prev ? {
                ...prev,
                batches: prev.batches.map(b => b.id === selectedBatchId ? {
                    ...b,
                    live_sessions: [...(b.live_sessions || []), newSession],
                    sessions_count: (b.sessions_count || 0) + 1
                } : b)
            } : null);
            setIsSessionModalOpen(false);
            resetSessionForm();
            showNotification('Session added successfully', 'success');
        } catch (error) {
            console.error(error);
            showNotification('Failed to add session', 'error');
        } finally { setIsSubmitting(false); }
    };

    const handleUpdateSession = async (e: any) => {
        const data = e instanceof FormData ? e : { ...sessionData, batch: parseInt(selectedBatchId!) };
        try {
            setIsSubmitting(true);
            const updated = await adminService.updateAdminLiveSession(selectedSessionId!, data);
            setCourse(prev => prev ? {
                ...prev,
                batches: prev.batches.map(b => ({
                    ...b,
                    live_sessions: b.live_sessions?.map(s => s.id === selectedSessionId ? updated : s)
                }))
            } : null);
            setIsSessionModalOpen(false);
            setIsEditingSession(false);
            resetSessionForm();
            showNotification('Session updated successfully', 'success');
        } catch (error) {
            console.error(error);
            showNotification('Failed to update session', 'error');
        } finally { setIsSubmitting(false); }
    };

    const handleDeleteSession = async (batchId: string, sessionId: string) => {
        if (!window.confirm('Delete this live session?')) return;
        try {
            await adminService.deleteAdminLiveSession(sessionId);
            setCourse(prev => prev ? {
                ...prev,
                batches: prev.batches.map(b => b.id === batchId ? {
                    ...b,
                    live_sessions: b.live_sessions?.filter(s => s.id !== sessionId),
                    sessions_count: Math.max(0, (b.sessions_count || 0) - 1)
                } : b)
            } : null);
            showNotification('Session deleted successfully', 'success');
        } catch (error) {
            console.error(error);
            showNotification('Failed to delete session', 'error');
        }
    };

    const handleDeleteCourse = async () => {
        if (!window.confirm('URGENT: This will delete the entire course, all modules, and all batches. This action cannot be undone. Proceed?')) return;
        try {
            await adminService.deleteAdminCourse(id!);
            showNotification('Course deleted successfully', 'success');
            navigate('/courses');
        } catch (error) {
            console.error(error);
            showNotification('Failed to delete course', 'error');
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-slate-500 font-bold animate-pulse">Loading course architecture...</p>
            </div>
        </div>
    );

    if (!course) return <div className="p-20 text-center font-bold text-slate-400">Course not found.</div>;

    return (
        <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-jakarta">
            <CourseHeader course={course} handleDeleteCourse={handleDeleteCourse} />

            {/* Navigation Tabs */}
            <div className="flex gap-1 bg-white p-1.5 rounded-2xl border border-slate-200 mt-8 mb-8 w-fit shadow-sm">
                {[
                    { id: 'curriculum', label: 'Curriculum', icon: LayoutGrid },
                    { id: 'batches', label: 'Batches & Live', icon: Users },
                    { id: 'description', label: 'Description', icon: Info },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                            : 'text-slate-500 hover:bg-slate-50'
                            }`}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="max-w-7xl">
                {activeTab === 'curriculum' && (
                    <CurriculumTab
                        modules={course.modules}
                        expandedModules={expandedModules}
                        toggleModule={toggleModule}
                        setIsModuleModalOpen={setIsModuleModalOpen}
                        setIsLessonModalOpen={setIsLessonModalOpen}
                        setSelectedModuleId={setSelectedModuleId}
                        setSelectedLessonId={setSelectedLessonId}
                        setModuleData={setModuleData}
                        setLessonData={setLessonData}
                        setIsEditingModule={setIsEditingModule}
                        setIsEditingLesson={setIsEditingLesson}
                        handleDeleteModule={handleDeleteModule}
                        handleDeleteLesson={handleDeleteLesson}
                    />
                )}

                {activeTab === 'batches' && (
                    <BatchesTab
                        batches={course.batches}
                        setIsBatchModalOpen={(val) => { console.log('Opening Batch Modal:', val); setIsBatchModalOpen(val); }}
                        setIsEditingBatch={setIsEditingBatch}
                        setSelectedBatchId={setSelectedBatchId}
                        setBatchData={setBatchData}
                        handleDeleteBatch={handleDeleteBatch}
                        setIsSessionModalOpen={setIsSessionModalOpen}
                        setIsEditingSession={setIsEditingSession}
                        setSelectedSessionId={setSelectedSessionId}
                        setSessionData={setSessionData}
                        handleDeleteSession={handleDeleteSession}
                    />
                )}

                {activeTab === 'description' && (
                    <DescriptionTab course={course} />
                )}
            </div>

            {/* Modals */}
            {isModuleModalOpen && (
                <ModuleModal
                    isEditing={isEditingModule}
                    isSubmitting={isSubmitting}
                    moduleData={moduleData}
                    setModuleData={setModuleData}
                    onSubmit={isEditingModule ? handleUpdateModule : handleAddModule}
                    onClose={() => { setIsModuleModalOpen(false); setIsEditingModule(false); setModuleData({ title: '', order: 0, description: '' }); }}
                />
            )}

            {isLessonModalOpen && (
                <LessonModal
                    isEditing={isEditingLesson}
                    isSubmitting={isSubmitting}
                    lessonData={lessonData}
                    setLessonData={setLessonData}
                    onSubmit={isEditingLesson ? handleUpdateLesson : handleAddLesson}
                    onClose={() => { setIsLessonModalOpen(false); setIsEditingLesson(false); resetLessonForm(); }}
                />
            )}

            {isBatchModalOpen && (
                <BatchModal
                    isEditing={isEditingBatch}
                    isSubmitting={isSubmitting}
                    batchData={batchData}
                    setBatchData={setBatchData}
                    onSubmit={isEditingBatch ? handleUpdateBatch : handleAddBatch}
                    onClose={() => { setIsBatchModalOpen(false); setIsEditingBatch(false); }}
                />
            )}

            {isSessionModalOpen && (
                <LiveSessionModal
                    isEditing={isEditingSession}
                    isSubmitting={isSubmitting}
                    sessionData={sessionData}
                    setSessionData={setSessionData}
                    onSubmit={isEditingSession ? handleUpdateSession : handleAddSession}
                    onClose={() => { setIsSessionModalOpen(false); setIsEditingSession(false); resetSessionForm(); }}
                />
            )}
        </div>
    );
};


