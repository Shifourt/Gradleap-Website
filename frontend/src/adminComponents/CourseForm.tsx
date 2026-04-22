import React, { useState, useEffect } from 'react';
import { Course, CourseCategory, Instructor } from '../utils/adminTypes';
import { getAdminCourseCategories, getAdminInstructors } from '../api/adminService';
import { Save, Plus, X, ExternalLink, BookOpen, Video, FileText } from 'lucide-react';
import { useAdminForm } from '../hooks/useAdminForm';

interface CourseFormProps {
    initialData?: Partial<Course>;
    onSubmit: (data: FormData) => Promise<void>;
    isLoading?: boolean;
}

import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

export const CourseForm = ({ initialData, onSubmit, isLoading }: CourseFormProps) => {
    // ... previous setup ...
    const quillModules = {
        toolbar: [
            [{ 'header': [1, 2, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['link'],
            ['clean']
        ],
    };

    const {
        formData,
        setFormData,
        handleChange,
        handleFileChange,
        getFormData,
        isEditing
    } = useAdminForm<any>({
        initialData: {
            title: initialData?.title || '',
            slug: initialData?.slug || '',
            course_type: initialData?.course_type || 'RECORDED',
            category: initialData?.category || '',
            instructors: initialData?.instructors || [],
            price: initialData?.price || 0,
            discounted_price: initialData?.discounted_price || 0,
            discount_percentage: initialData?.discount_percentage || 0,
            video_url: initialData?.video_url || '',
            short_description: initialData?.short_description || '',
            description: initialData?.description || '',
            is_featured: initialData?.is_featured || false,
            is_discounted: initialData?.is_discounted || false,
            is_active: initialData?.is_active ?? true,
            status: initialData?.status || 'Draft',
            allow_installments: initialData?.allow_installments || false,
            installment_count: initialData?.installment_count || 1,
            installment_duration_days: initialData?.installment_duration_days || 30,
            installment_total_price: initialData?.installment_total_price || 0,
            id: initialData?.id
        },
        autoSlug: true,
        autoDiscount: true
    });

    const [categories, setCategories] = useState<CourseCategory[]>([]);
    const [instructors, setInstructors] = useState<Instructor[]>([]);

    useEffect(() => {
        const loadDependencies = async () => {
            try {
                const [cats, insts] = await Promise.all([
                    getAdminCourseCategories(),
                    getAdminInstructors()
                ]);
                setCategories(cats);
                setInstructors(insts);
            } catch (err) {
                console.error("Failed to load form dependencies", err);
            }
        };
        loadDependencies();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Since getFormData yields FormData, we can pass it directly
        // Backend expects FormData for courses because of thumbnails
        await onSubmit(getFormData());
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[85vh] overflow-y-auto px-1 pr-1 custom-scrollbar">

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 space-y-4">
                    {/* Basic Info Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Essential Details</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Course Title</label>
                                <input required type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-blue-500/20 outline-none text-xs font-bold" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">URL Slug</label>
                                <input required type="text" name="slug" value={formData.slug} onChange={handleChange} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-blue-500/20 outline-none text-xs font-bold" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Course Type</label>
                                <select name="course_type" value={formData.course_type} onChange={handleChange} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-blue-500/20 outline-none text-xs font-bold">
                                    <option value="RECORDED">Recorded</option>
                                    <option value="LIVE">Live</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Category</label>
                                <select required name="category" value={formData.category} onChange={handleChange} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-blue-500/20 outline-none text-xs font-bold">
                                    <option value="">Select Category</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase text-slate-500">Assign Instructors</label>

                            <div className="flex flex-wrap gap-1.5 mb-2">
                                {(formData.instructors || []).map((id: string) => {
                                    const instructor = instructors.find(i => String(i.id) === String(id));
                                    return (
                                        <div key={id} className="flex items-center gap-2 px-2 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-md text-[10px] font-black uppercase">
                                            <span>{instructor?.name || '...'}</span>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setFormData(prev => ({
                                                        ...prev,
                                                        instructors: (prev.instructors || []).filter((i: string) => i !== id)
                                                    }));
                                                }}
                                                className="text-slate-400 hover:text-rose-500"
                                            >
                                                <X size={10} />
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="relative">
                                <select
                                    name="instructor_selector"
                                    value=""
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        if (val && !(formData.instructors || []).includes(val)) {
                                            setFormData(prev => ({
                                                ...prev,
                                                instructors: [...(prev.instructors || []), val]
                                            }));
                                        }
                                    }}
                                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-blue-500/20 outline-none text-xs font-bold appearance-none cursor-pointer"
                                >
                                    <option value="">+ Add Instructor...</option>
                                    {instructors
                                        .filter(inst => !(formData.instructors || []).includes(String(inst.id)))
                                        .map(inst => (
                                            <option key={inst.id} value={inst.id}>{inst.name}</option>
                                        ))
                                    }
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Pricing & Status - Flattened */}
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                            <h3 className="text-[10px] font-black uppercase text-slate-500">Pricing & Status</h3>
                            <div className="flex items-center gap-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" name="is_featured" checked={!!formData.is_featured} onChange={handleChange} className="w-4 h-4 rounded text-blue-600 focus:ring-0 border-slate-300" />
                                    <span className="text-[9px] font-black uppercase text-slate-600">Featured</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" name="status" checked={formData.status === 'Published'} onChange={(e) => setFormData({ ...formData, status: e.target.checked ? 'Published' : 'Draft' })} className="w-4 h-4 rounded text-blue-600 focus:ring-0 border-slate-300" />
                                    <span className="text-[9px] font-black uppercase text-slate-600">Published</span>
                                </label>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase text-slate-500">Base Price (৳)</label>
                                    <input required type="number" name="price" value={formData.price} onChange={handleChange} className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-1 focus:ring-blue-500/20 outline-none text-sm font-black text-slate-900" />
                                </div>

                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" name="is_discounted" checked={!!formData.is_discounted} onChange={handleChange} className="w-4 h-4 rounded text-rose-600 focus:ring-0 border-slate-300" />
                                        <span className="text-[10px] font-black uppercase text-slate-700">Apply Discount</span>
                                    </label>

                                    {formData.is_discounted && (
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="space-y-1">
                                                <span className="text-[9px] font-black text-rose-500 uppercase">Sale Price</span>
                                                <input type="number" name="discounted_price" value={formData.discounted_price} onChange={handleChange} className="w-full px-3 py-1.5 bg-white border border-rose-200 rounded-lg outline-none text-xs font-black text-rose-600" />
                                            </div>
                                            <div className="space-y-1">
                                                <span className="text-[9px] font-black text-rose-500 uppercase">Off (%)</span>
                                                <input type="number" name="discount_percentage" value={formData.discount_percentage} onChange={handleChange} className="w-full px-3 py-1.5 bg-rose-50 border border-rose-200 rounded-lg outline-none text-xs font-black text-rose-600" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" name="allow_installments" checked={!!formData.allow_installments} onChange={handleChange} className="w-4 h-4 rounded text-blue-600 focus:ring-0 border-slate-300" />
                                    <span className="text-[10px] font-black uppercase text-slate-700">Installment Plan</span>
                                </label>

                                {formData.allow_installments && (
                                    <div className="space-y-3">
                                        <div className="space-y-1">
                                            <span className="text-[9px] font-black text-slate-400 uppercase">Total Plan Price</span>
                                            <input type="number" name="installment_total_price" value={formData.installment_total_price} onChange={handleChange} className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg outline-none text-xs font-black" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="space-y-1">
                                                <span className="text-[9px] font-black text-slate-400 uppercase">Count</span>
                                                <input type="number" name="installment_count" value={formData.installment_count} onChange={handleChange} className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg outline-none text-xs font-black" />
                                            </div>
                                            <div className="space-y-1">
                                                <span className="text-[9px] font-black text-slate-400 uppercase">Refill (Days)</span>
                                                <input type="number" name="installment_duration_days" value={formData.installment_duration_days} onChange={handleChange} className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg outline-none text-xs font-black" />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Media & Assets */}
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase text-slate-500">Assets</label>
                                <div className="space-y-2">
                                    <div className="space-y-1">
                                        <span className="text-[9px] font-bold text-slate-400 block px-1">Thumbnail</span>
                                        <input type="file" onChange={(e) => handleFileChange(e, 'thumbnail')} className="w-full text-[10px] text-slate-500 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-[9px] file:font-black file:bg-blue-50 file:text-blue-600 cursor-pointer" />
                                    </div>
                                    <div className="space-y-1">
                                        <span className="text-[9px] font-bold text-slate-400 block px-1">Promo Video URL</span>
                                        <input type="text" name="video_url" value={formData.video_url} onChange={handleChange} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-xs font-bold" placeholder="https://..." />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase text-slate-500">Curriculum Overview</label>
                            <div className="rich-editor-sm">
                                <ReactQuill
                                    theme="snow"
                                    value={formData.short_description}
                                    onChange={(val) => setFormData(prev => ({ ...prev, short_description: val }))}
                                    modules={quillModules}
                                    className="bg-slate-50 rounded-lg overflow-hidden border border-slate-200"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1.5 border-t border-slate-100 pt-4">
                        <label className="text-[10px] font-black uppercase text-slate-500">Full Description</label>
                        <div className="rich-editor-lg">
                            <ReactQuill
                                theme="snow"
                                value={formData.description}
                                onChange={(val) => setFormData(prev => ({ ...prev, description: val }))}
                                modules={quillModules}
                                className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-2 flex justify-end">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full md:w-auto px-8 py-3 bg-slate-900 hover:bg-black text-white rounded-xl font-black uppercase tracking-wider text-xs shadow-lg transition-all disabled:opacity-50"
                >
                    {isLoading ? 'Saving...' : isEditing ? 'Update Course' : 'Publish Course'}
                </button>
            </div>
        </form>
    );
};
