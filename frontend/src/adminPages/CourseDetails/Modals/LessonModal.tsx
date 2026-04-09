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
                className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-lg shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] p-6 relative z-[100001] border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tight">{isEditing ? 'Edit Lesson' : 'Add Content'}</h3>
                <form onSubmit={onSubmit} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2">
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Lesson Title</label>
                            <input required value={lessonData.title} onChange={e => setLessonData({ ...lessonData, title: e.target.value })} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-xs dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Slug</label>
                            <input required value={lessonData.slug} onChange={e => setLessonData({ ...lessonData, slug: e.target.value })} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-[10px] text-slate-500" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Order</label>
                            <input type="number" required value={lessonData.order} onChange={e => setLessonData({ ...lessonData, order: parseInt(e.target.value) })} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-xs dark:text-white" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Lesson Type</label>
                        <div className="grid grid-cols-4 gap-2">
                            {['VIDEO', 'LIVE', 'DOCUMENT', 'QUIZ'].map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setLessonData({ ...lessonData, lesson_type: type as any })}
                                    className={`py-1.5 text-[9px] font-black rounded-lg border transition-all ${lessonData.lesson_type === type
                                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:border-blue-200'
                                        }`}
                                >
                                    {type === 'DOCUMENT' ? 'DOC' : type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-3">
                        {lessonData.lesson_type === 'VIDEO' && (
                            <>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="col-span-2">
                                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Video URL</label>
                                        <input value={lessonData.video_url || ''} onChange={e => setLessonData({ ...lessonData, video_url: e.target.value })} className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold" placeholder="Vimeo/Youtube URL" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Duration</label>
                                        <input value={lessonData.video_duration || ''} onChange={e => setLessonData({ ...lessonData, video_duration: e.target.value })} className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold" placeholder="12:30" />
                                    </div>
                                    <div className="pt-5">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" checked={lessonData.is_preview} onChange={e => setLessonData({ ...lessonData, is_preview: e.target.checked })} className="w-4 h-4 rounded text-blue-600" />
                                            <span className="text-[10px] font-black uppercase text-slate-500">Free Preview</span>
                                        </label>
                                    </div>
                                </div>
                            </>
                        )}

                        {lessonData.lesson_type === 'LIVE' && (
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Live Link</label>
                                <input value={lessonData.live_link || ''} onChange={e => setLessonData({ ...lessonData, live_link: e.target.value })} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold" placeholder="Zoom/Meet Link" />
                            </div>
                        )}

                        {lessonData.lesson_type === 'DOCUMENT' && (
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Document File</label>
                                <input type="file" onChange={e => setLessonData({ ...lessonData, document_file: e.target.files?.[0] || null })} className="w-full text-[10px] file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:bg-blue-50 file:text-blue-600" />
                            </div>
                        )}

                        {lessonData.lesson_type === 'QUIZ' && (
                            <div className="grid grid-cols-3 gap-2">
                                <div>
                                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Min</label>
                                    <input type="number" value={lessonData.quiz_duration || 0} onChange={e => setLessonData({ ...lessonData, quiz_duration: parseInt(e.target.value) })} className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold" />
                                </div>
                                <div>
                                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Pass %</label>
                                    <input type="number" value={lessonData.quiz_pass_percentage || 50} onChange={e => setLessonData({ ...lessonData, quiz_pass_percentage: parseInt(e.target.value) })} className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold" />
                                </div>
                                <div>
                                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Qs</label>
                                    <input type="number" value={lessonData.total_questions || 0} onChange={e => setLessonData({ ...lessonData, total_questions: parseInt(e.target.value) })} className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold" />
                                </div>
                            </div>
                        )}
 
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Notes</label>
                            <textarea value={lessonData.content || ''} onChange={e => setLessonData({ ...lessonData, content: e.target.value })} className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold min-h-[60px]" placeholder="Lesson notes..." />
                        </div>
                    </div>

                    <div className="flex gap-2 pt-3">
                        <button type="button" onClick={onClose} className="flex-1 py-2 text-[10px] font-black uppercase text-slate-400 hover:bg-slate-50 rounded-lg">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase shadow-lg shadow-blue-500/10 hover:bg-blue-700 transition-all">
                            {isSubmitting ? 'Saving...' : (isEditing ? 'Update' : 'Add Lesson')}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};
