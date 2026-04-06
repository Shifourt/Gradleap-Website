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

export const CourseForm = ({ initialData, onSubmit, isLoading }: CourseFormProps) => {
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
        <form onSubmit={handleSubmit} className="space-y-8 max-h-[80vh] overflow-y-auto px-1 pr-4 custom-scrollbar">
            
            <div className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden shadow-sm">
                <div className="p-8 space-y-8">
                    {/* Basic Info Section */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                           <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><BookOpen size={20}/></div>
                           <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Essential Details</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Course Title</label>
                                <input required type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 outline-none text-sm font-bold" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black uppercase text-slate-500 ml-1">URL Slug</label>
                                <input required type="text" name="slug" value={formData.slug} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 outline-none text-sm font-bold" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Course Type</label>
                                <select name="course_type" value={formData.course_type} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 outline-none text-sm font-bold">
                                    <option value="RECORDED">Recorded</option>
                                    <option value="LIVE">Live</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Category</label>
                                <select required name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 outline-none text-sm font-bold">
                                    <option value="">Select Category</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Assign Instructors</label>
                            
                            {/* Selected Instructors Tags */}
                            <div className="flex flex-wrap gap-2 mb-3">
                                {(formData.instructors || []).map((id: string) => {
                                    const instructor = instructors.find(i => String(i.id) === String(id));
                                    return (
                                        <div key={id} className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-full text-[10px] font-black uppercase shadow-sm animate-in zoom-in-95 duration-200">
                                            <span>{instructor?.name || 'Loading...'}</span>
                                            <button 
                                                type="button" 
                                                onClick={() => {
                                                    setFormData(prev => ({
                                                        ...prev,
                                                        instructors: (prev.instructors || []).filter((i: string) => i !== id)
                                                    }));
                                                }}
                                                className="hover:text-rose-200 transition-colors"
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    );
                                })}
                                {(formData.instructors || []).length === 0 && (
                                    <div className="text-[10px] font-bold text-slate-400 italic py-2">No instructors assigned yet...</div>
                                )}
                            </div>

                            {/* Dropdown Selector */}
                            <div className="relative group">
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
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/5 outline-none text-sm font-bold appearance-none cursor-pointer hover:border-blue-300 transition-all"
                                >
                                    <option value="">+ Add Instructor...</option>
                                    {instructors
                                        .filter(inst => !(formData.instructors || []).includes(String(inst.id)))
                                        .map(inst => (
                                            <option key={inst.id} value={inst.id}>{inst.name}</option>
                                        ))
                                    }
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-blue-500 transition-colors">
                                    <Plus size={16} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Pricing & Featured */}
                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 space-y-6">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                            <h3 className="text-sm font-black uppercase tracking-widest text-blue-900">Commercials & Status</h3>
                            <div className="flex items-center gap-6">
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <input type="checkbox" name="is_featured" checked={!!formData.is_featured} onChange={handleChange} className="w-5 h-5 rounded-lg text-blue-600 focus:ring-0 border-slate-300" />
                                    <span className="text-[10px] font-black uppercase text-slate-600 group-hover:text-blue-600 transition-colors">Featured</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <input type="checkbox" name="is_active" checked={!!formData.is_active} onChange={handleChange} className="w-5 h-5 rounded-lg text-blue-600 focus:ring-0 border-slate-300" />
                                    <span className="text-[10px] font-black uppercase text-slate-600 group-hover:text-blue-600 transition-colors">Active</span>
                                </label>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Base Price (৳)</label>
                                    <input required type="number" name="price" value={formData.price} onChange={handleChange} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 transition-all outline-none text-lg font-black text-slate-900" />
                                </div>

                                <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <input type="checkbox" name="is_discounted" checked={!!formData.is_discounted} onChange={handleChange} className="w-5 h-5 rounded-lg text-rose-600 focus:ring-0 border-slate-300 transition-all group-hover:scale-110" />
                                        <span className="text-xs font-black uppercase text-slate-700 group-hover:text-rose-500 transition-colors">Enable Discount</span>
                                    </label>

                                    {formData.is_discounted && (
                                        <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2">
                                            <div className="space-y-1">
                                                <span className="text-[9px] font-black text-rose-400 uppercase tracking-widest ml-1">Sale Price</span>
                                                <input type="number" name="discounted_price" value={formData.discounted_price} onChange={handleChange} className="w-full px-4 py-2 bg-rose-50 border border-rose-100 rounded-xl outline-none text-rose-600 font-black" />
                                            </div>
                                            <div className="space-y-1">
                                                <span className="text-[9px] font-black text-rose-400 uppercase tracking-widest ml-1">Off (%)</span>
                                                <input type="number" name="discount_percentage" value={formData.discount_percentage} onChange={handleChange} className="w-full px-4 py-2 bg-rose-600 text-white rounded-xl outline-none font-black" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="p-8 bg-blue-600 rounded-[2.5rem] text-white shadow-xl shadow-blue-500/20 space-y-4">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" name="allow_installments" checked={!!formData.allow_installments} onChange={handleChange} className="w-5 h-5 rounded-lg bg-blue-500 border-blue-400 focus:ring-0" />
                                    <span className="text-xs font-black uppercase group-hover:text-blue-100 transition-colors">Installment Plans</span>
                                </label>

                                {formData.allow_installments && (
                                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                                        <div className="space-y-1.5">
                                            <span className="text-[9px] font-black text-blue-200 uppercase tracking-widest ml-1">Total Plan Price</span>
                                            <input type="number" name="installment_total_price" value={formData.installment_total_price} onChange={handleChange} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl outline-none font-black text-white" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-1.5">
                                                <span className="text-[9px] font-black text-blue-200 uppercase tracking-widest ml-1">Installments</span>
                                                <input type="number" name="installment_count" value={formData.installment_count} onChange={handleChange} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl outline-none font-black text-white" />
                                            </div>
                                            <div className="space-y-1.5">
                                                <span className="text-[9px] font-black text-blue-200 uppercase tracking-widest ml-1">Gap (Days)</span>
                                                <input type="number" name="installment_duration_days" value={formData.installment_duration_days} onChange={handleChange} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl outline-none font-black text-white" />
                                            </div>
                                        </div>
                                        <div className="p-3 bg-blue-700/50 rounded-2xl border border-white/10">
                                           <p className="text-[10px] font-bold text-blue-100 italic leading-tight text-center">
                                              ৳{((formData.installment_total_price || 0) / (formData.installment_count || 1)).toLocaleString()} per {formData.installment_duration_days} days
                                           </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Media & Descriptions */}
                    <div className="space-y-8">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
                                   <Video size={18} className="text-blue-500"/>
                                   <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Preview & Assets</h3>
                                </div>
                                <div className="space-y-4">
                                   <div className="space-y-1.5">
                                       <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Thumbnail Image</label>
                                       <input type="file" onChange={(e) => handleFileChange(e, 'thumbnail')} className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-blue-50 file:text-blue-600 cursor-pointer" />
                                   </div>
                                   <div className="space-y-1.5">
                                       <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Video Intro URL</label>
                                       <input type="text" name="video_url" value={formData.video_url} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm font-bold" placeholder="https://youtube.com/..." />
                                   </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
                                   <FileText size={18} className="text-blue-500"/>
                                   <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Marketing Text</h3>
                                </div>
                                <div className="space-y-4">
                                   <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Short Summary (500 chars)</label>
                                   <textarea name="short_description" value={formData.short_description} onChange={handleChange} rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-sm font-bold resize-none" placeholder="Brief summary for catalog cards..." />
                                </div>
                            </div>
                         </div>

                         <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Full Curriculum / Course Description</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} rows={12} className="w-full px-6 py-6 bg-slate-50 border border-slate-200 rounded-[2rem] outline-none text-sm font-bold leading-relaxed" placeholder="Detailed curriculum breakdown..." />
                         </div>
                    </div>
                </div>
            </div>

            <div className="pt-4 flex justify-end">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-12 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 transition-all disabled:opacity-50 hover:scale-105 active:scale-95"
                >
                    {isLoading ? 'Processing...' : isEditing ? 'Update Course' : 'Publish Course'}
                </button>
            </div>
        </form>
    );
};
