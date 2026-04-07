import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Users, Calendar, Edit, Trash2, CheckCircle2, Video, FileText, HelpCircle } from 'lucide-react';
import { Batch } from '../../utils/adminTypes';

interface BatchesTabProps {
    batches: Batch[];
    setIsBatchModalOpen: (open: boolean) => void;
    setIsEditingBatch: (editing: boolean) => void;
    setSelectedBatchId: (id: string | null) => void;
    setBatchData: (data: any) => void;
    handleDeleteBatch: (id: string) => void;
    setIsSessionModalOpen: (open: boolean) => void;
    setIsEditingSession: (editing: boolean) => void;
    setSelectedSessionId: (id: string | null) => void;
    setSessionData: (data: any) => void;
    handleDeleteSession: (batchId: string, sessionId: string) => void;
}

export const BatchesTab: React.FC<BatchesTabProps> = ({
    batches, setIsBatchModalOpen, setIsEditingBatch, setSelectedBatchId, setBatchData, handleDeleteBatch,
    setIsSessionModalOpen, setIsEditingSession, setSelectedSessionId, setSessionData, handleDeleteSession
}) => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-black text-slate-900">Live Batches</h3>
                    <p className="text-sm text-slate-500">Manage student cohorts and interactive live sessions</p>
                </div>
                <button
                    onClick={() => {
                        setIsEditingBatch(false);
                        setBatchData({
                            name: '', start_date: '', end_date: '',
                            enrollment_start_date: '', enrollment_end_date: '',
                            capacity: 20, price: 0,
                            allow_installments: false,
                            installment_count: 1,
                            installment_duration_days: 30,
                            installment_total_price: 0
                        });
                        setIsBatchModalOpen(true);
                    }}
                    className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all"
                >
                    <Plus className="w-4 h-4" /> Add Batch
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {batches?.map(batch => (
                    <div key={batch.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h4 className="text-lg font-black text-slate-900">{batch.name}</h4>
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${batch.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                                            }`}>
                                            {batch.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
                                        <Calendar className="w-3.5 h-3.5" />
                                        {new Date(batch.start_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} - {new Date(batch.end_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => {
                                            setSelectedBatchId(batch.id);
                                            setBatchData({
                                                name: batch.name,
                                                slug: batch.slug,
                                                start_date: batch.start_date,
                                                end_date: batch.end_date,
                                                enrollment_start_date: batch.enrollment_start_date,
                                                enrollment_end_date: batch.enrollment_end_date,
                                                capacity: batch.capacity,
                                                price: batch.price,
                                                allow_installments: batch.allow_installments,
                                                installment_count: batch.installment_count,
                                                installment_duration_days: batch.installment_duration_days,
                                                installment_total_price: batch.installment_total_price
                                            });
                                            setIsEditingBatch(true);
                                            setIsBatchModalOpen(true);
                                        }}
                                        className="p-2 text-slate-300 hover:text-blue-600 transition-colors"
                                    >
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDeleteBatch(batch.id)}
                                        className="p-2 text-slate-300 hover:text-rose-600 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                    <div className="text-2xl font-black text-slate-900">{batch.sessions_count || 0}</div>
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Sessions</div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                    <div className="text-2xl font-black text-slate-900">{batch.capacity}</div>
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Capacity</div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest pb-2 border-b border-slate-100">
                                    <span>Live Sessions</span>
                                    <button
                                        onClick={() => {
                                            setSelectedBatchId(batch.id);
                                            setIsEditingSession(false);
                                            setSessionData({ 
                                                title: '', 
                                                date: '', 
                                                start_time: '', 
                                                end_time: '', 
                                                meeting_link: '', 
                                                recording_url: '', 
                                                description: '',
                                                session_type: 'LIVE',
                                                document_file: null,
                                                quiz: '',
                                                quiz_duration: 0,
                                                quiz_pass_percentage: 50,
                                                total_questions: 0,
                                                order: (batch.live_sessions?.length || 0) + 1
                                            });
                                            setIsSessionModalOpen(true);
                                        }}
                                        className="text-indigo-600 hover:text-indigo-700 font-black"
                                    >
                                        + Add Session
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {batch.live_sessions && batch.live_sessions.length > 0 ? (
                                        batch.live_sessions.map(session => (
                                            <div key={session.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100 group/session">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                                        session.is_completed 
                                                            ? 'bg-emerald-100 text-emerald-600' 
                                                            : session.session_type === 'DOCUMENT'
                                                            ? 'bg-amber-100 text-amber-600'
                                                            : session.session_type === 'QUIZ'
                                                            ? 'bg-rose-100 text-rose-600'
                                                            : 'bg-indigo-100 text-indigo-600'
                                                    }`}>
                                                        {session.is_completed ? (
                                                            <CheckCircle2 className="w-4 h-4" />
                                                        ) : session.session_type === 'DOCUMENT' ? (
                                                            <FileText className="w-4 h-4" />
                                                        ) : session.session_type === 'QUIZ' ? (
                                                            <HelpCircle className="w-4 h-4" />
                                                        ) : (
                                                            <Video className="w-4 h-4" />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <div className="text-xs font-bold text-slate-900">{session.title}</div>
                                                            <span className="text-[8px] font-black uppercase text-slate-400 bg-slate-100 px-1 rounded">
                                                                {session.session_type || 'LIVE'}
                                                            </span>
                                                        </div>
                                                        <div className="text-[10px] text-slate-400 font-medium">
                                                            {session.date ? new Date(session.date).toLocaleDateString() : 'No date set'} 
                                                            {session.start_time && ` • ${session.start_time}`} 
                                                            {session.end_time && ` - ${session.end_time}`}
                                                        </div>
                                                        {session.session_type === 'QUIZ' && (
                                                            <div className="mt-2">
                                                                <Link
                                                                    to={`/dashboard/teaching/quiz/${session.id}/questions?type=live`}
                                                                    className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 text-[9px] font-black uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 transition-all hover:shadow-md"
                                                                >
                                                                    <HelpCircle className="w-3 h-3" /> Manage Questions
                                                                </Link>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-1 opacity-0 group-hover/session:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedBatchId(batch.id);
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
                                                            setIsEditingSession(true);
                                                            setIsSessionModalOpen(true);
                                                        }}
                                                        className="p-1.5 text-slate-400 hover:text-blue-600"
                                                    >
                                                        <Edit className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteSession(batch.id, session.id)}
                                                        className="p-1.5 text-slate-400 hover:text-rose-600"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center py-6">
                                            <p className="text-xs text-slate-400 italic">No sessions scheduled yet.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {(batches?.length === 0) && (
                    <div className="lg:col-span-2 text-center py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl">
                        <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                        <h4 className="text-lg font-bold text-slate-900">No Active Batches</h4>
                        <p className="text-slate-500 text-sm max-w-xs mx-auto mt-1">Setup your live class cohorts and interactive session schedules.</p>
                        <button
                            onClick={() => setIsBatchModalOpen(true)}
                            className="mt-6 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold"
                        >
                            Add Your First Batch
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
