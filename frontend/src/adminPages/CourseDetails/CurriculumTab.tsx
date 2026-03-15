import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, LayoutGrid, ChevronDown, Edit, Trash2, PlayCircle, FileText, Clock, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Module, Lesson } from '../../utils/adminTypes';

interface CurriculumTabProps {
    modules: Module[];
    expandedModules: string[];
    toggleModule: (id: string) => void;
    setIsModuleModalOpen: (open: boolean) => void;
    setIsLessonModalOpen: (open: boolean) => void;
    setSelectedModuleId: (id: string | null) => void;
    setSelectedLessonId: (id: string | null) => void;
    setModuleData: (data: any) => void;
    setLessonData: (data: any) => void;
    setIsEditingModule: (editing: boolean) => void;
    setIsEditingLesson: (editing: boolean) => void;
    handleDeleteModule: (id: string) => void;
    handleDeleteLesson: (moduleId: string, lessonId: string) => void;
}

export const CurriculumTab: React.FC<CurriculumTabProps> = ({
    modules, expandedModules, toggleModule,
    setIsModuleModalOpen, setIsLessonModalOpen,
    setSelectedModuleId, setSelectedLessonId,
    setModuleData, setLessonData,
    setIsEditingModule, setIsEditingLesson,
    handleDeleteModule, handleDeleteLesson
}) => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-black text-slate-900">Course Curriculum</h3>
                    <p className="text-sm text-slate-500">Manage your recorded content and learning modules</p>
                </div>
                <button
                    onClick={() => {
                        setIsEditingModule(false);
                        setModuleData({ title: '', order: (modules.length || 0) + 1, description: '' });
                        setIsModuleModalOpen(true);
                    }}
                    className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all"
                >
                    <Plus className="w-4 h-4" /> Add Module
                </button>
            </div>

            <div className="space-y-4">
                {modules?.map((module, index) => (
                    <div key={module.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                        <div
                            onClick={() => toggleModule(module.id)}
                            className="p-5 flex items-center justify-between cursor-pointer group select-none"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-black text-sm">
                                    {index + 1}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{module.title}</h4>
                                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{module.lessons?.length || 0} Lessons • Recorded Content</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedModuleId(module.id);
                                        setModuleData({ title: module.title, order: module.order, description: module.description || '' });
                                        setIsEditingModule(true);
                                        setIsModuleModalOpen(true);
                                    }}
                                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                >
                                    <Edit className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteModule(module.id);
                                    }}
                                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <div className={`p-1 text-slate-400 transition-transform ${expandedModules.includes(module.id) ? 'rotate-180' : ''}`}>
                                    <ChevronDown className="w-5 h-5" />
                                </div>
                            </div>
                        </div>

                        <AnimatePresence>
                            {expandedModules.includes(module.id) && (
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: 'auto' }}
                                    exit={{ height: 0 }}
                                    className="overflow-hidden bg-slate-50/50 border-t border-slate-100"
                                >
                                    <div className="p-5 space-y-3">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Module Lessons</span>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedModuleId(module.id);
                                                    setIsEditingLesson(false);
                                                    setIsLessonModalOpen(true);
                                                }}
                                                className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-xs font-black uppercase tracking-wider"
                                            >
                                                <Plus className="w-3.5 h-3.5" /> Add Lesson
                                            </button>
                                        </div>
                                        {module.lessons?.map((lesson) => (
                                            <div key={lesson.id} className="bg-white p-4 rounded-xl border border-slate-200/60 flex items-center justify-between group shadow-sm hover:border-blue-200 transition-all">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                                                        {lesson.lesson_type === 'VIDEO' ? <PlayCircle className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-slate-900">{lesson.title}</div>
                                                        <div className="flex flex-wrap items-center gap-3 mt-1">
                                                            <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider px-1.5 py-0.5 bg-slate-100 rounded">{lesson.lesson_type}</span>
                                                            {lesson.lesson_type === 'VIDEO' && lesson.video_duration && (
                                                                <span className="flex items-center gap-1 text-[10px] text-slate-500 font-bold"><Clock className="w-3 h-3" /> {lesson.video_duration}</span>
                                                            )}
                                                            {lesson.lesson_type === 'QUIZ' && (
                                                                <Link
                                                                    to={`/courses/quiz/${lesson.id}/questions`}
                                                                    onClick={(e) => e.stopPropagation()}
                                                                    className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700 text-[10px] font-black uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 transition-all hover:shadow-sm"
                                                                >
                                                                    <HelpCircle className="w-3 h-3" /> Questions
                                                                </Link>
                                                            )}
                                                            {lesson.is_preview && <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 text-[8px] font-black uppercase rounded border border-emerald-100 italic">Preview Available</span>}
                                                            <span className="text-[9px] text-slate-300 font-medium italic">Order: {lesson.order}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedLessonId(lesson.id);
                                                            setLessonData({
                                                                title: lesson.title,
                                                                slug: lesson.slug,
                                                                order: lesson.order,
                                                                lesson_type: lesson.lesson_type,
                                                                video_duration: lesson.video_duration || '',
                                                                is_preview: lesson.is_preview || false,
                                                                video_url: lesson.video_url || '',
                                                                live_link: lesson.live_link || '',
                                                                document_file: null,
                                                                quiz_duration: lesson.quiz_duration || 0,
                                                                quiz_pass_percentage: lesson.quiz_pass_percentage || 50,
                                                                total_questions: lesson.total_questions || 0,
                                                                content: lesson.content || ''
                                                            });
                                                            setIsEditingLesson(true);
                                                            setIsLessonModalOpen(true);
                                                        }}
                                                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                    >
                                                        <Edit className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDeleteLesson(module.id, lesson.id);
                                                        }}
                                                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                        {(module.lessons?.length === 0) && (
                                            <div className="text-center py-8 text-slate-400 text-sm italic">No lessons added to this module yet.</div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}

                {(!modules || modules.length === 0) && (
                    <div className="text-center py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl">
                        <LayoutGrid className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                        <h4 className="text-lg font-bold text-slate-900">No Curriculum Yet</h4>
                        <p className="text-slate-500 text-sm max-w-xs mx-auto mt-1">Start building your course structure by adding your first educational module.</p>
                        <button
                            onClick={() => {
                                setIsEditingModule(false);
                                setModuleData({ title: '', order: 1, description: '' });
                                setIsModuleModalOpen(true);
                            }}
                            className="mt-6 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold"
                        >
                            Add Your First Module
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
