import React, { useState, useEffect } from 'react';
import { Course, CourseCategory, Instructor } from '../utils/adminTypes';
import { getAdminCourseCategories, getAdminInstructors } from '../api/adminService';
import { Save, Plus, X, ExternalLink } from 'lucide-react';

interface CourseFormProps {
    initialData?: Partial<Course>;
    onSubmit: (data: Partial<Course>) => Promise<void>;
    isLoading?: boolean;
}

export const CourseForm = ({ initialData, onSubmit, isLoading }: CourseFormProps) => {
    const [formData, setFormData] = useState<Partial<Course>>({
        title: initialData?.title || '',
        slug: initialData?.slug || '',
        course_type: initialData?.course_type || 'RECORDED',
        category: initialData?.category || '',
        instructors: initialData?.instructors || [],
        price: initialData?.price || 0,
        discounted_price: initialData?.discounted_price || 0,
        video_url: initialData?.video_url || '',
        short_description: initialData?.short_description || '',
        description: initialData?.description || '',
        is_featured: initialData?.is_featured || false,
        is_discounted: initialData?.is_discounted || false,
        is_active: initialData?.is_active ?? true,
        status: initialData?.status || 'Draft',
        // Installment Data
        allow_installments: initialData?.allow_installments || false,
        installment_count: initialData?.installment_count || 1,
        installment_duration_days: initialData?.installment_duration_days || 30,
        installment_total_price: initialData?.installment_total_price || 0,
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

    useEffect(() => {
        if (!initialData && formData.title) {
            setFormData(prev => ({
                ...prev,
                slug: prev.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
            }));
        }
    }, [formData.title, initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

        setFormData(prev => ({
            ...prev,
            [name]: (name === 'price' || 
                     name === 'discounted_price' || 
                     name === 'installment_count' || 
                     name === 'installment_duration_days' || 
                     name === 'installment_total_price'
                    ) ? Number(val) : val
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData(prev => ({ ...prev, thumbnail: e.target.files![0] }));
        }
    };

    const calculateDiscountPercentage = () => {
        if (!formData.price || !formData.discounted_price || formData.price <= formData.discounted_price) return 0;
        return Math.round(((formData.price - formData.discounted_price) / formData.price) * 100);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="relative">

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="p-6 space-y-6">
                    {/* Title & Slug */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700">Title <span className="text-rose-500">*</span></label>
                        <div className="md:col-span-3">
                            <input
                                required
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full px-3 py-2 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700">Slug <span className="text-rose-500">*</span></label>
                        <div className="md:col-span-3">
                            <input
                                required
                                type="text"
                                name="slug"
                                value={formData.slug}
                                onChange={handleChange}
                                className="w-full px-3 py-2 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm placeholder:italic placeholder:text-slate-400"
                                placeholder="e.g. advanced-react-patterns"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700">Course type <span className="text-rose-500">*</span></label>
                        <div className="md:col-span-3">
                            <select
                                name="course_type"
                                value={formData.course_type}
                                onChange={handleChange}
                                className="w-full px-3 py-2 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                            >
                                <option value="RECORDED">Recorded</option>
                                <option value="LIVE">Live</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700">Category <span className="text-rose-500">*</span></label>
                        <div className="md:col-span-3 flex gap-2 items-center">
                            <select
                                required
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                            >
                                <option value="">---------</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                            <button type="button" className="p-2 text-yellow-600 hover:bg-yellow-50 rounded"><ExternalLink className="w-4 h-4" /></button>
                            <button type="button" className="p-2 text-green-600 hover:bg-green-50 rounded"><Plus className="w-4 h-4" /></button>
                            <button type="button" className="p-2 text-rose-600 hover:bg-rose-50 rounded"><X className="w-4 h-4" /></button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700">Instructors <span className="text-rose-500">*</span></label>
                        <div className="md:col-span-3 flex flex-col gap-2">
                            <select
                                multiple
                                required
                                name="instructors"
                                value={formData.instructors as any || []}
                                onChange={(e) => {
                                    const selectedOptions = Array.from((e.target as HTMLSelectElement).selectedOptions).map(opt => opt.value);
                                    setFormData(prev => ({ ...prev, instructors: selectedOptions }));
                                }}
                                className="w-full px-3 py-2 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm min-h-[120px]"
                            >
                                {instructors.map(inst => (
                                    <option key={inst.id} value={inst.id}>{inst.name}</option>
                                ))}
                            </select>
                            <p className="text-[10px] text-slate-400 font-medium">
                                * Hold <kbd className="bg-slate-100 px-1 rounded">Ctrl</kbd> or <kbd className="bg-slate-100 px-1 rounded">Cmd</kbd> to select multiple mentors
                            </p>
                        </div>
                    </div>

                    {/* Pricing */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700">Price <span className="text-rose-500">*</span></label>
                        <div className="md:col-span-3">
                            <input
                                required
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                className="w-48 px-3 py-2 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700">Is Featured</label>
                        <div className="md:col-span-3">
                            <input
                                type="checkbox"
                                name="is_featured"
                                checked={formData.is_featured}
                                onChange={handleChange}
                                className="w-4 h-4 text-blue-600 bg-white border-slate-300 rounded focus:ring-blue-500"
                            />
                            <span className="ml-2 text-xs text-slate-500">Show this course in featured sections</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700 text-rose-600">Is Discounted</label>
                        <div className="md:col-span-3">
                            <input
                                type="checkbox"
                                name="is_discounted"
                                checked={formData.is_discounted}
                                onChange={handleChange}
                                className="w-4 h-4 text-rose-600 bg-white border-slate-300 rounded focus:ring-rose-500"
                            />
                            <span className="ml-2 text-xs text-slate-500">Enable promotional pricing</span>
                        </div>
                    </div>

                    {formData.is_discounted && (
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center bg-rose-50/50 p-4 rounded-xl border border-rose-100 animate-in fade-in slide-in-from-top-2">
                            <label className="text-sm font-bold text-rose-700">Discount Details</label>
                            <div className="md:col-span-3 flex flex-wrap items-center gap-6">
                                <div className="space-y-1.5">
                                    <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">Sale Price (৳)</span>
                                    <input
                                        type="number"
                                        name="discounted_price"
                                        value={formData.discounted_price}
                                        onChange={handleChange}
                                        className="w-32 px-3 py-2 bg-white border border-rose-200 rounded focus:ring-1 focus:ring-rose-500 outline-none text-sm font-bold text-rose-600"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">Off (%)</span>
                                    <div className="h-9 px-4 flex items-center bg-rose-600 text-white rounded text-sm font-black shadow-sm ring-2 ring-rose-200">
                                        -{calculateDiscountPercentage()}%
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Installments Section */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700 text-primary">Allow Installments</label>
                        <div className="md:col-span-3">
                            <input
                                type="checkbox"
                                name="allow_installments"
                                checked={formData.allow_installments}
                                onChange={handleChange}
                                className="w-4 h-4 text-primary bg-white border-slate-300 rounded focus:ring-primary"
                            />
                            <span className="ml-2 text-xs text-slate-500">Enable installment-based payment plans for this course</span>
                        </div>
                    </div>

                    {formData.allow_installments && (
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center bg-primary/5 p-4 rounded-xl border border-primary/10 animate-in fade-in slide-in-from-top-2">
                            <label className="text-sm font-bold text-primary">Installment Details</label>
                            <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
                                <div className="space-y-1.5">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Plan Total Price (৳)</span>
                                    <input
                                        type="number"
                                        name="installment_total_price"
                                        value={formData.installment_total_price}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded focus:ring-1 focus:ring-primary outline-none text-sm font-bold"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Installment Count</span>
                                    <input
                                        type="number"
                                        name="installment_count"
                                        min={1}
                                        value={formData.installment_count}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded focus:ring-1 focus:ring-primary outline-none text-sm font-bold"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Gap (Days)</span>
                                    <input
                                        type="number"
                                        name="installment_duration_days"
                                        min={1}
                                        value={formData.installment_duration_days}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded focus:ring-1 focus:ring-primary outline-none text-sm font-bold"
                                    />
                                </div>
                            </div>
                            <div className="md:col-start-2 md:col-span-3 mt-2">
                                <p className="text-[10px] text-slate-400 italic">
                                    Calculated monthly payment: <span className="text-primary font-bold">৳{((formData.installment_total_price || 0) / (formData.installment_count || 1)).toLocaleString()}</span> every {formData.installment_duration_days} days.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Media */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700">Thumbnail</label>
                        <div className="md:col-span-3">
                            <input
                                type="file"
                                onChange={handleFileChange}
                                className="text-sm text-slate-500 file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-bold text-slate-700">Video url</label>
                        <div className="md:col-span-3">
                            <input
                                type="text"
                                name="video_url"
                                value={formData.video_url}
                                onChange={handleChange}
                                className="w-full px-3 py-2 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                            />
                        </div>
                    </div>

                    {/* Rich Text / Description */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <label className="text-sm font-bold text-slate-700 pt-2">Description</label>
                        <div className="md:col-span-3">
                            {/* Toolbar Simulation */}
                            <div className="border border-slate-300 rounded-t overflow-hidden bg-slate-50 flex flex-wrap p-1 gap-1 border-b-0">
                                <button type="button" className="px-2 py-1 bg-white border border-slate-300 rounded font-bold text-xs">B</button>
                                <button type="button" className="px-2 py-1 bg-white border border-slate-300 rounded italic text-xs">I</button>
                                <button type="button" className="px-2 py-1 bg-white border border-slate-300 rounded underline text-xs">U</button>
                                <span className="w-[1px] bg-slate-300 mx-1"></span>
                                <button type="button" className="px-2 py-1 bg-white border border-slate-300 rounded text-xs">List</button>
                                <button type="button" className="px-2 py-1 bg-white border border-slate-300 rounded text-xs">Link</button>
                            </div>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={8}
                                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-b focus:ring-1 focus:ring-blue-500 outline-none text-sm resize-y"
                            />
                        </div>
                    </div>

                    {/* Short Description */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <label className="text-sm font-bold text-slate-700 pt-2">Short Description</label>
                        <div className="md:col-span-3">
                            <textarea
                                name="short_description"
                                value={formData.short_description}
                                onChange={handleChange}
                                rows={3}
                                maxLength={500}
                                placeholder="Brief summary for course cards (max 500 characters)..."
                                className="w-full px-3 py-2 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none text-sm resize-none"
                            />
                            <div className="flex justify-end mt-1">
                                <span className="text-[10px] text-slate-400">{(formData.short_description?.length || 0)}/500</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center pb-6">
                        <label className="text-sm font-bold text-slate-700">Is active</label>
                        <div className="md:col-span-3">
                            <input
                                type="checkbox"
                                name="is_active"
                                checked={formData.is_active}
                                onChange={handleChange}
                                className="w-4 h-4 text-blue-600 bg-white border-slate-300 rounded focus:ring-blue-500"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Actions - Matching the top bar */}
            <div className="flex flex-wrap gap-2 mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl items-center justify-end">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                >
                    <Save className="w-4 h-4" />
                    Save
                </button>
                <button
                    type="button"
                    className="px-4 py-2 bg-cyan-500 text-white rounded-lg text-sm font-bold hover:bg-cyan-600 transition-all shadow-sm"
                >
                    Save and add another
                </button>
                <button
                    type="button"
                    className="px-4 py-2 bg-cyan-500 text-white rounded-lg text-sm font-bold hover:bg-cyan-600 transition-all shadow-sm"
                >
                    Save and continue editing
                </button>
            </div>
        </form>
    );
};
