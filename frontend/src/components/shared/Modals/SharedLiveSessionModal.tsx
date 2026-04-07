import React from 'react';
import ReactDOM from 'react-dom';
import { Plus, Video, FileText, HelpCircle } from 'lucide-react';

interface LiveSessionModalProps {
    isEditing: boolean;
    isSubmitting: boolean;
    sessionData: any;
    setSessionData: (data: any) => void;
    onSubmit: (e: any) => void;
    onClose: () => void;
}

/**
 * Shared Universal Session Modal
 * Used by both Admin (Batch Management) and Instructor (Teaching Hub)
 */
export const SharedLiveSessionModal: React.FC<LiveSessionModalProps> = ({
    isEditing, isSubmitting, sessionData, setSessionData, onSubmit, onClose
}) => {
    return ReactDOM.createPortal(
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 isolate">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer" onClick={onClose} />
            
            <div 
                className="bg-white dark:bg-slate-900 rounded-[2rem] w-full max-w-lg shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] p-8 relative z-[100001] border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto no-scrollbar opacity-100 visible"
            >
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{isEditing ? 'Edit Session' : 'Add New Session'}</h3>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-rose-500 transition-all rounded-full hover:bg-rose-50 dark:hover:bg-rose-900/20">
                        <Plus className="w-6 h-6 rotate-45" />
                    </button>
                </div>
                <form 
                    onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData();
                        Object.entries(sessionData).forEach(([key, value]) => {
                            if (value === null || value === undefined) return;

                            if (key === 'document_file') {
                                if (value instanceof File) {
                                    formData.append(key, value);
                                }
                                return;
                            }

                            formData.append(key, value instanceof File ? value : String(value));
                        });
                        onSubmit(formData);
                    }} 
                    className="space-y-4"
                >
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-1">
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Session Title</label>
                            <input required value={sessionData.title || ''} onChange={e => setSessionData({ ...sessionData, title: e.target.value })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold dark:text-white text-black" placeholder="e.g. Introduction to React" />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Order (1, 2, 3...)</label>
                            <input type="number" value={sessionData.order || 0} onChange={e => setSessionData({ ...sessionData, order: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold dark:text-white text-black" />
                        </div>
                        {(!sessionData.session_type || sessionData.session_type === 'LIVE') && (
                            <>
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Date</label>
                                    <input type="date" required value={sessionData.date || ''} onChange={e => setSessionData({ ...sessionData, date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold dark:text-white text-black" />
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">From</label>
                                        <input type="time" required value={sessionData.start_time || ''} onChange={e => setSessionData({ ...sessionData, start_time: e.target.value })} className="w-full px-3 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold dark:text-white text-black text-xs" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">To</label>
                                        <input type="time" required value={sessionData.end_time || ''} onChange={e => setSessionData({ ...sessionData, end_time: e.target.value })} className="w-full px-3 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold dark:text-white text-black text-xs" />
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Session Type</label>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { id: 'LIVE', label: 'Live', icon: Video },
                                { id: 'DOCUMENT', label: 'Doc', icon: FileText },
                                { id: 'QUIZ', label: 'Quiz', icon: HelpCircle },
                            ].map((type) => (
                                <button
                                    key={type.id}
                                    type="button"
                                    onClick={() => setSessionData({ ...sessionData, session_type: type.id as any })}
                                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-[10px] font-black px-2 transition-all ${
                                        (sessionData.session_type || 'LIVE') === type.id
                                            ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20'
                                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:border-blue-300'
                                    }`}
                                >
                                    <type.icon className="w-3 h-3" />
                                    {type.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-5 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
                        {(!sessionData.session_type || sessionData.session_type === 'LIVE') && (
                            <>
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Meeting Link</label>
                                    <input value={sessionData.meeting_link || ''} onChange={e => setSessionData({ ...sessionData, meeting_link: e.target.value })} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" placeholder="Zoom/Google Meet link" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Recording URL (Optional)</label>
                                    <input value={sessionData.recording_url || ''} onChange={e => setSessionData({ ...sessionData, recording_url: e.target.value })} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" placeholder="Link to session recording" />
                                </div>
                            </>
                        )}

                        {sessionData.session_type === 'DOCUMENT' && (
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Document File</label>
                                <input 
                                    type="file" 
                                    onChange={e => setSessionData({ ...sessionData, document_file: e.target.files?.[0] || null })} 
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-xs" 
                                />
                                {typeof sessionData.document_file === 'string' && (
                                    <div className="mt-2 text-[8px] font-black text-blue-600 uppercase">
                                        Current: {sessionData.document_file.split('/').pop()}
                                    </div>
                                )}
                            </div>
                        )}

                        {sessionData.session_type === 'QUIZ' && (
                            <div className="space-y-4">
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Mins</label>
                                        <input type="number" value={sessionData.quiz_duration || 0} onChange={e => setSessionData({ ...sessionData, quiz_duration: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Pass %</label>
                                        <input type="number" value={sessionData.quiz_pass_percentage || 50} onChange={e => setSessionData({ ...sessionData, quiz_pass_percentage: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Total Qs</label>
                                        <input type="number" value={sessionData.total_questions || 0} onChange={e => setSessionData({ ...sessionData, total_questions: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Session Notes / Description</label>
                            <textarea value={sessionData.description || ''} onChange={e => setSessionData({ ...sessionData, description: e.target.value })} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold min-h-[100px] dark:text-white text-black text-sm" placeholder="Add session notes or description..." />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95">
                            {isSubmitting ? (isEditing ? 'Updating...' : 'Adding...') : (isEditing ? 'Update Session' : 'Add Session')}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};
