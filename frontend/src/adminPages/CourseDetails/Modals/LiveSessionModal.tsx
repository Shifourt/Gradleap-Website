import React from 'react';
import ReactDOM from 'react-dom';
import { Plus } from 'lucide-react';

interface LiveSessionModalProps {
    isEditing: boolean;
    isSubmitting: boolean;
    sessionData: any;
    setSessionData: (data: any) => void;
    onSubmit: (e: React.FormEvent) => void;
    onClose: () => void;
}

export const LiveSessionModal: React.FC<LiveSessionModalProps> = ({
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
                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{isEditing ? 'Edit Live Session' : 'Add Live Session'}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <Plus className="w-6 h-6 rotate-45" />
                    </button>
                </div>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Session Title</label>
                        <input required value={sessionData.title || ''} onChange={e => setSessionData({ ...sessionData, title: e.target.value })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" placeholder="e.g. Introduction to React" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Date</label>
                        <input type="date" required value={sessionData.date || ''} onChange={e => setSessionData({ ...sessionData, date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Start Time</label>
                            <input type="time" required value={sessionData.start_time || ''} onChange={e => setSessionData({ ...sessionData, start_time: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">End Time</label>
                            <input type="time" required value={sessionData.end_time || ''} onChange={e => setSessionData({ ...sessionData, end_time: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Meeting Link</label>
                        <input value={sessionData.meeting_link || ''} onChange={e => setSessionData({ ...sessionData, meeting_link: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" placeholder="Zoom/Google Meet link" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Recorded URL (Optional)</label>
                        <input value={sessionData.recording_url || ''} onChange={e => setSessionData({ ...sessionData, recording_url: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" placeholder="Link to session recording" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Description</label>
                        <textarea value={sessionData.description || ''} onChange={e => setSessionData({ ...sessionData, description: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold min-h-[100px] text-black" placeholder="What will be covered in this session?" />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all">
                            {isSubmitting ? (isEditing ? 'Updating...' : 'Adding...') : (isEditing ? 'Update Session' : 'Add Session')}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};
