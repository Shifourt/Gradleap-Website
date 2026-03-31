import React from 'react';
import ReactDOM from 'react-dom';

interface LessonModalProps {
    isEditing: boolean;
    isSubmitting: boolean;
    lessonData: any;
    setLessonData: (data: any) => void;
    onSubmit: (e: React.FormEvent) => void;
    onClose: () => void;
}

export const LessonModal: React.FC<LessonModalProps> = ({
    isEditing, isSubmitting, lessonData, setLessonData, onSubmit, onClose
}) => {
    React.useEffect(() => {
        if (!isEditing && lessonData.title) {
            setLessonData({
                ...lessonData,
                slug: lessonData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
            });
        }
    }, [lessonData.title, isEditing]);

    return ReactDOM.createPortal(
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 isolate">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer" onClick={onClose} />
            
            <div 
                className="bg-white dark:bg-slate-900 rounded-[2rem] w-full max-w-lg shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] p-8 relative z-[100001] border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto no-scrollbar opacity-100 visible"
            >
                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6 font-jakarta uppercase tracking-tight">{isEditing ? 'Edit Lesson' : 'Add Lesson Content'}</h3>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Lesson Title</label>
                            <input required value={lessonData.title} onChange={e => setLessonData({ ...lessonData, title: e.target.value })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold dark:text-white text-black" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Slug</label>
                            <input required value={lessonData.slug} onChange={e => setLessonData({ ...lessonData, slug: e.target.value })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Order</label>
                            <input type="number" required value={lessonData.order} onChange={e => setLessonData({ ...lessonData, order: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Lesson Type</label>
                        <div className="grid grid-cols-4 gap-2">
                            {['VIDEO', 'LIVE', 'DOCUMENT', 'QUIZ'].map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setLessonData({ ...lessonData, lesson_type: type as any })}
                                    className={`py-2 text-[10px] font-black rounded-lg border transition-all ${lessonData.lesson_type === type
                                        ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:border-blue-200'
                                        }`}
                                >
                                    {type === 'DOCUMENT' ? 'DOC' : type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                        {lessonData.lesson_type === 'VIDEO' && (
                            <>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Video URL</label>
                                        <input value={lessonData.video_url || ''} onChange={e => setLessonData({ ...lessonData, video_url: e.target.value })} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" placeholder="Vimeo/Youtube URL" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Duration</label>
                                        <input value={lessonData.video_duration || ''} onChange={e => setLessonData({ ...lessonData, video_duration: e.target.value })} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" placeholder="12:30" />
                                    </div>
                                    <label className="flex items-center gap-3 cursor-pointer pt-6">
                                        <input type="checkbox" checked={lessonData.is_preview} onChange={e => setLessonData({ ...lessonData, is_preview: e.target.checked })} className="w-5 h-5 rounded-lg text-blue-600" />
                                        <span className="text-[10px] font-black uppercase text-slate-600">Free Preview</span>
                                    </label>
                                </div>
                            </>
                        )}

                        {lessonData.lesson_type === 'LIVE' && (
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Live Session Link</label>
                                <input value={lessonData.live_link || ''} onChange={e => setLessonData({ ...lessonData, live_link: e.target.value })} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none font-bold text-black" placeholder="Zoom/Meet Link" />
                            </div>
                        )}

                        {lessonData.lesson_type === 'DOCUMENT' && (
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Document File</label>
                                <input type="file" onChange={e => setLessonData({ ...lessonData, document_file: e.target.files?.[0] || null })} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none font-bold text-xs" />
                            </div>
                        )}

                        {lessonData.lesson_type === 'QUIZ' && (
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Duration (min)</label>
                                    <input type="number" value={lessonData.quiz_duration || 0} onChange={e => setLessonData({ ...lessonData, quiz_duration: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none font-bold text-black" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Pass %</label>
                                    <input type="number" value={lessonData.quiz_pass_percentage || 50} onChange={e => setLessonData({ ...lessonData, quiz_pass_percentage: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none font-bold text-black" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Total Qs</label>
                                    <input type="number" value={lessonData.total_questions || 0} onChange={e => setLessonData({ ...lessonData, total_questions: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" />
                                </div>
                            </div>
                        )}
 
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Content / Notes</label>
                            <textarea value={lessonData.content || ''} onChange={e => setLessonData({ ...lessonData, content: e.target.value })} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold min-h-[100px] dark:text-white text-black" placeholder="Add lesson notes or description..." />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all">
                            {isSubmitting ? (isEditing ? 'Updating...' : 'Adding...') : (isEditing ? 'Update' : 'Add Lesson')}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};
