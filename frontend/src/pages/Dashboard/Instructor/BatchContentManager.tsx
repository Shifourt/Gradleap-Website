import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
    Video, 
    FileText, 
    HelpCircle, 
    Plus, 
    ChevronLeft, 
    MoreVertical, 
    Edit, 
    Trash2, 
    Calendar, 
    Clock, 
    ExternalLink,
    LayoutGrid,
    Search,
    AlertCircle
} from 'lucide-react';
import { instructorService } from '../../../api/instructorService';
import { Batch, LiveSession } from '../../../utils/adminTypes';
import { useNotification } from '../../../components/NotificationContext';
import { SharedLiveSessionModal } from '../../../components/shared/Modals/SharedLiveSessionModal';
import { useManagementFilter } from '../../../hooks/management/useManagementFilter';

export const BatchContentManager: React.FC = () => {
    const { batchId } = useParams<{ batchId: string }>();
    const navigate = useNavigate();
    const { showNotification } = useNotification();
    
    // States
    const [batch, setBatch] = useState<Batch | null>(null);
    const [sessions, setSessions] = useState<LiveSession[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // Modal States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
    const [sessionData, setSessionData] = useState<any>({
        title: '', date: '', start_time: '', end_time: '',
        meeting_link: '', recording_url: '', description: '',
        session_type: 'LIVE', document_file: null, quiz: '',
        quiz_duration: 0, quiz_pass_percentage: 50, total_questions: 0, order: 0
    });

    useEffect(() => {
        if (batchId) fetchBatchDetails();
    }, [batchId]);

    const fetchBatchDetails = async () => {
        try {
            setLoading(true);
            const data = await instructorService.getBatchDetails(batchId!);
            setBatch(data);
            setSessions(data.live_sessions || []);
        } catch (error) {
            console.error('Error fetching batch content:', error);
            showNotification('Access denied or batch not found', 'error');
            navigate('/dashboard/teaching/batches');
        } finally {
            setLoading(false);
        }
    };

    const handleAddSession = () => {
        setIsEditing(false);
        setSessionData({
            title: '', date: '', start_time: '', end_time: '',
            meeting_link: '', recording_url: '', description: '',
            session_type: 'LIVE', document_file: null, quiz: '',
            quiz_duration: 0, quiz_pass_percentage: 50, total_questions: 0,
            order: sessions.length + 1
        });
        setIsModalOpen(true);
    };

    const handleEditSession = (session: LiveSession) => {
        setIsEditing(true);
        setSelectedSessionId(session.id);
        setSessionData({
            title: session.title,
            date: session.date,
            start_time: session.start_time,
            end_time: session.end_time,
            meeting_link: session.meeting_link || '',
            recording_url: session.recording_url || '',
            description: session.description || '',
            session_type: session.session_type || 'LIVE',
            document_file: session.document_file || null,
            quiz: session.quiz || '',
            quiz_duration: session.quiz_duration || 0,
            quiz_pass_percentage: session.quiz_pass_percentage || 50,
            total_questions: session.total_questions || 0,
            order: session.order || 0
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (formData: any) => {
        try {
            setIsSaving(true);
            if (isEditing && selectedSessionId) {
                const updated = await instructorService.updateBatchSession(selectedSessionId, formData);
                setSessions(prev => prev.map(s => s.id === selectedSessionId ? updated : s));
                showNotification('Session updated successfully', 'success');
            } else {
                const created = await instructorService.createBatchSession(batchId!, formData);
                setSessions(prev => [...prev, created]);
                showNotification('New session added', 'success');
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error('Error saving session:', error);
            showNotification('Failed to save session', 'error');
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteSession = async (sessionId: string) => {
        if (!window.confirm('Are you sure you want to delete this session?')) return;
        try {
            await instructorService.deleteBatchSession(sessionId);
            setSessions(prev => prev.filter(s => s.id !== sessionId));
            showNotification('Session deleted', 'success');
        } catch (error) {
            console.error('Error deleting session:', error);
            showNotification('Failed to delete session', 'error');
        }
    };

    const filteredSessions = useManagementFilter(
        sessions,
        searchTerm,
        ['title'],
        undefined
    ).sort((a, b) => (a.order || 0) - (b.order || 0));

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-slate-500 font-bold animate-pulse">Loading teaching hub...</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link to="/dashboard/teaching/batches" className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 text-slate-400 hover:text-blue-600 transition-all shadow-sm">
                        <ChevronLeft size={20} />
                    </Link>
                    <div>
                        <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded-full w-fit mb-2">
                           Content Management
                        </div>
                        <h1 className="text-3xl font-black dark:text-white leading-tight">{batch?.name || 'Batch Hub'}</h1>
                        <p className="text-slate-500 font-medium">Add and edit sessions, documents, and quizzes for your students.</p>
                    </div>
                </div>
                <button 
                    onClick={handleAddSession}
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95"
                >
                    <Plus size={18} />
                    Add New Session
                </button>
            </div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-4 items-center bg-white dark:bg-slate-900 p-4 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input 
                        type="text" 
                        placeholder="Search sessions by title..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-16 pr-6 py-4 bg-slate-50 dark:bg-slate-950/50 border-none rounded-3xl text-sm font-bold outline-none focus:ring-4 ring-blue-500/5 transition-all dark:text-white"
                    />
                </div>
            </div>

            {/* Sessions List */}
            <div className="grid grid-cols-1 gap-4">
                {filteredSessions.length > 0 ? (
                    filteredSessions.map((session) => (
                        <div key={session.id} className="group bg-white dark:bg-slate-900 p-3 rounded-[2.5rem] border border-slate-50 dark:border-slate-800 hover:border-blue-500/20 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/5">
                            <div className="flex flex-col md:flex-row items-center gap-6 p-3">
                                {/* Type Icon */}
                                <div className={`w-16 h-16 rounded-[1.75rem] flex flex-col items-center justify-center border shrink-0 ${
                                    session.session_type === 'DOCUMENT'
                                    ? 'bg-amber-50 border-amber-100 text-amber-600'
                                    : session.session_type === 'QUIZ'
                                    ? 'bg-rose-50 border-rose-100 text-rose-600'
                                    : 'bg-blue-50 border-blue-100 text-blue-600'
                                }`}>
                                    {session.session_type === 'DOCUMENT' ? <FileText size={20} /> : 
                                     session.session_type === 'QUIZ' ? <HelpCircle size={20} /> : 
                                     <Video size={20} />}
                                    <span className="text-[7px] font-black uppercase tracking-tighter mt-1">{session.session_type || 'LIVE'}</span>
                                </div>

                                {/* Info */}
                                <div className="flex-1 text-center md:text-left">
                                    <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded">
                                            Order #{session.order || 0}
                                        </div>
                                        {session.is_completed && (
                                            <div className="text-[9px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded">
                                                Completed
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="text-xl font-black dark:text-white mb-2">{session.title}</h3>
                                    
                                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                        {session.date && (
                                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                                                <Calendar size={12} className="text-blue-500" />
                                                {new Date(session.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </div>
                                        )}
                                        {session.start_time && (
                                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                                                <Clock size={12} className="text-blue-500" />
                                                {session.start_time} {session.end_time ? `- ${session.end_time}` : ''}
                                            </div>
                                        )}
                                        {session.meeting_link && (
                                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-blue-500">
                                                <ExternalLink size={12} />
                                                Link Attached
                                            </div>
                                        )}
                                        {session.session_type === 'QUIZ' && (
                                            <Link 
                                                to={`/dashboard/teaching/quiz/${session.id}/questions?type=live`}
                                                className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full hover:bg-emerald-100 transition-all border border-emerald-100"
                                            >
                                                <HelpCircle size={12} />
                                                Manage Questions
                                            </Link>
                                        )}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <button 
                                        onClick={() => handleEditSession(session)}
                                        className="p-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-white rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-all"
                                    >
                                        <Edit size={18} />
                                    </button>
                                    <button 
                                        onClick={() => handleDeleteSession(session.id)}
                                        className="p-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-white rounded-2xl hover:bg-rose-50 hover:text-rose-600 transition-all"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-white dark:bg-slate-900 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-[3rem]">
                        <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-[2rem] flex items-center justify-center mx-auto mb-6">
                            <LayoutGrid className="text-slate-300" size={32} />
                        </div>
                        <h3 className="text-xl font-black dark:text-white">No content added yet</h3>
                        <p className="text-slate-500 font-medium max-w-xs mx-auto mt-2 mb-8">Start building your curriculum by adding your first session or resource.</p>
                        <button 
                            onClick={handleAddSession}
                            className="px-8 py-3 bg-blue-600 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-lg shadow-blue-600/20"
                        >
                            Create First Session
                        </button>
                    </div>
                )}
            </div>

            {isModalOpen && (
                <SharedLiveSessionModal 
                    isEditing={isEditing}
                    isSubmitting={isSaving}
                    sessionData={sessionData}
                    setSessionData={setSessionData}
                    onSubmit={handleSubmit}
                    onClose={() => setIsModalOpen(false)}
                />
            )}
        </div>
    );
};
