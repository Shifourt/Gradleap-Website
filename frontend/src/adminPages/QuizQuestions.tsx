import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { useParams, Link } from 'react-router-dom';
import {
    getAdminQuizQuestions,
    createAdminQuizQuestion,
    updateAdminQuizQuestion,
    deleteAdminQuizQuestion
} from '../api/adminService';
import { QuizQuestion, Lesson } from '../utils/adminTypes';
import {
    Plus, Trash2, Edit, ChevronLeft,
    Image as ImageIcon, CheckCircle, XCircle,
    HelpCircle, Save, X, Sparkles
} from 'lucide-react';
import { useNotification } from '../components/NotificationContext';
import { useManagementFilter } from '../hooks/management/useManagementFilter';

export const QuizQuestions = () => {
    const { showNotification } = useNotification();
    const { id: targetId } = useParams<{ id: string }>();
    const query = new URLSearchParams(window.location.search);
    const isLive = query.get('type') === 'live';
    
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState<QuizQuestion | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        type: 'SINGLE' as 'SINGLE' | 'MULTIPLE' | 'TRUE_FALSE',
        question: '',
        description: '',
        point: 1,
        order: 0,
        options: ['', ''],
        correct_answers: [] as string[],
        image: null as File | null
    });

    useEffect(() => {
        if (targetId) {
            fetchData();
        }
    }, [targetId]);

    const filteredQuestions = useManagementFilter(
        questions,
        '', // Questions list doesn't have a search bar yet, but hook is ready for it
        ['question']
    );

    const fetchData = async () => {
        try {
            const qs = isLive 
                ? await getAdminQuizQuestions(undefined, targetId!)
                : await getAdminQuizQuestions(targetId!);
            setQuestions(qs);
        } catch (error) {
            console.error("Failed to fetch questions:", error);
            showNotification("Failed to fetch questions", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (question?: QuizQuestion) => {
        if (question) {
            setEditingQuestion(question);
            setFormData({
                type: question.type,
                question: question.question,
                description: question.description || '',
                point: question.point,
                order: question.order,
                options: question.options,
                correct_answers: question.correct_answers,
                image: null
            });
        } else {
            setEditingQuestion(null);
            setFormData({
                type: 'SINGLE',
                question: '',
                description: '',
                point: 1,
                order: questions.length,
                options: ['', ''],
                correct_answers: [],
                image: null
            });
        }
        setIsModalOpen(true);
    };

    const handleAddOption = () => {
        setFormData(prev => ({ ...prev, options: [...prev.options, ''] }));
    };

    const handleRemoveOption = (index: number) => {
        const newOptions = formData.options.filter((_, i) => i !== index);
        const optValue = formData.options[index];
        const newCorrect = formData.correct_answers.filter(ans => ans !== optValue);
        setFormData(prev => ({ ...prev, options: newOptions, correct_answers: newCorrect }));
    };

    const handleOptionChange = (index: number, value: string) => {
        const oldVal = formData.options[index];
        const newOptions = [...formData.options];
        newOptions[index] = value;
        const newCorrect = formData.correct_answers.map(ans => ans === oldVal ? value : ans);
        setFormData(prev => ({ ...prev, options: newOptions, correct_answers: newCorrect }));
    };

    const toggleCorrectAnswer = (optionValue: string) => {
        if (formData.type === 'SINGLE' || formData.type === 'TRUE_FALSE') {
            setFormData(prev => ({ ...prev, correct_answers: [optionValue] }));
        } else {
            setFormData(prev => ({
                ...prev,
                correct_answers: prev.correct_answers.includes(optionValue)
                    ? prev.correct_answers.filter(ans => ans !== optionValue)
                    : [...prev.correct_answers, optionValue]
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const data = new FormData();
            if (isLive) {
                data.append('live_session', targetId!);
            } else {
                data.append('lesson', targetId!);
            }
            data.append('type', formData.type);
            data.append('question', formData.question);
            data.append('description', formData.description);
            data.append('point', formData.point.toString());
            data.append('order', formData.order.toString());
            data.append('options', JSON.stringify(formData.options));
            data.append('correct_answers', JSON.stringify(formData.correct_answers));
            if (formData.image) data.append('image', formData.image);

            if (editingQuestion) {
                const updated = await updateAdminQuizQuestion(editingQuestion.id, data);
                setQuestions(prev => prev.map(q => q.id === updated.id ? updated : q));
                showNotification("Question updated successfully", "success");
            } else {
                const created = await createAdminQuizQuestion(data);
                setQuestions(prev => [...prev, created]);
                showNotification("Question created successfully", "success");
            }

            setIsModalOpen(false);
            // Optionally still fetch to ensure server-side order/logic is synced
            fetchData();
        } catch (error) {
            console.error(error);
            showNotification("Failed to save question", "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm("Are you sure you want to delete this question?")) {
            try {
                await deleteAdminQuizQuestion(id);
                fetchData();
                showNotification("Question deleted successfully", "success");
            } catch (error) {
                console.error(error);
                showNotification("Failed to delete question", "error");
            }
        }
    };

    if (loading) return <div className="p-8 flex justify-center"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={() => window.history.back()} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                        <ChevronLeft className="w-6 h-6 text-slate-600" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-black text-slate-900">Manage Questions</h1>
                        <p className="text-sm text-slate-500 uppercase tracking-widest font-black opacity-50">{isLive ? 'Live Session' : 'Lesson'} ID: {targetId}</p>
                    </div>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all"
                >
                    <Plus className="w-4 h-4" /> Add Question
                </button>
            </div>

            <div className="space-y-4">
                {questions.length === 0 ? (
                    <div className="text-center py-20 bg-white border-2 border-dashed border-slate-200 rounded-3xl">
                        <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                        <h4 className="text-lg font-bold text-slate-900">No Questions Yet</h4>
                        <p className="text-slate-500 text-sm max-w-xs mx-auto mt-1">Start adding questions to your quiz. You can support single, multiple choice, and true/false types.</p>
                        <button onClick={() => handleOpenModal()} className="mt-6 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold">Add First Question</button>
                    </div>
                ) : (
                    filteredQuestions.map((q, idx) => (
                        <div key={q.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
                            <div className="p-6 flex items-start gap-6">
                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 font-black text-slate-400">
                                    {idx + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-black uppercase rounded tracking-wider">
                                            {q.type.replace('_', ' ')}
                                        </span>
                                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                            {q.point} Points
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-4">{q.question}</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {q.options.map((opt, i) => (
                                            <div key={i} className={`p-3 rounded-xl border flex items-center gap-3 ${q.correct_answers.includes(opt)
                                                    ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
                                                    : 'bg-slate-50 border-slate-100 text-slate-600'
                                                }`}>
                                                {q.correct_answers.includes(opt) ? <CheckCircle className="w-4 h-4 shrink-0" /> : <div className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0" />}
                                                <span className="text-sm font-medium">{opt}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                    <button onClick={() => handleOpenModal(q)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Edit className="w-4 h-4" /></button>
                                    <button onClick={() => handleDelete(q.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"><Trash2 className="w-4 h-4" /></button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {isModalOpen && ReactDOM.createPortal(
                <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 isolate">
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer" onClick={() => setIsModalOpen(false)} />
                    <div className="relative bg-white rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] z-[100001] opacity-100 visible">
                        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <div>
                                <h3 className="text-xl font-black text-slate-900">{editingQuestion ? 'Edit Question' : 'Add New Question'}</h3>
                                <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-black">Configure your assessment criteria</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl transition-all"><X className="w-6 h-6 text-slate-400" /></button>
                        </div>

                        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Question Type</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {['SINGLE', 'MULTIPLE', 'TRUE_FALSE'].map((t) => (
                                            <button
                                                key={t}
                                                type="button"
                                                onClick={() => {
                                                    const newType = t as any;
                                                    let newOptions = formData.options;
                                                    if (newType === 'TRUE_FALSE') newOptions = ['True', 'False'];
                                                    setFormData({ ...formData, type: newType, options: newOptions, correct_answers: [] });
                                                }}
                                                className={`py-3 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${formData.type === t
                                                        ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20'
                                                        : 'bg-white border-slate-200 text-slate-400 hover:border-blue-200'
                                                    }`}
                                            >
                                                {t.replace('_', ' ')}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Question Text</label>
                                    <textarea required value={formData.question} onChange={e => setFormData({ ...formData, question: e.target.value })} className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 font-bold transition-all min-h-[100px] text-black" />
                                </div>
                                <div className="col-span-1">
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Points</label>
                                    <input type="number" value={formData.point} onChange={e => setFormData({ ...formData, point: parseInt(e.target.value) })} className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-black" />
                                </div>
                                <div className="col-span-2">
                                    <div className="flex items-center justify-between mb-4">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Options</label>
                                        {formData.type !== 'TRUE_FALSE' && (
                                            <button type="button" onClick={handleAddOption} className="text-[10px] font-black uppercase text-blue-600 hover:text-blue-700 flex items-center gap-1"><Plus className="w-3 h-3" /> Add</button>
                                        )}
                                    </div>
                                    <div className="space-y-3">
                                        {formData.options.map((opt, i) => (
                                            <div key={i} className="flex gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() => toggleCorrectAnswer(opt)}
                                                    className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-all ${formData.correct_answers.includes(opt) ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-200 text-slate-300'}`}
                                                >
                                                    <CheckCircle className="w-6 h-6" />
                                                </button>
                                                <input required value={opt} onChange={e => handleOptionChange(i, e.target.value)} className="flex-1 px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-black" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </form>
                        <div className="p-8 bg-slate-50 border-t border-slate-100 flex gap-4">
                            <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black uppercase tracking-widest">Cancel</button>
                            <button onClick={handleSubmit} disabled={isSubmitting || formData.correct_answers.length === 0} className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest">Save Question</button>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};
