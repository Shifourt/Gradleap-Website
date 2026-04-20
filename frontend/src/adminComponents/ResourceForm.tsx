import React from 'react';
import { FreeResource } from '../utils/adminTypes';
import { Save, X, FileText, Image as ImageIcon } from 'lucide-react';
import { useAdminForm } from '../hooks/useAdminForm';

interface ResourceFormProps {
    initialData?: Partial<FreeResource>;
    onSubmit: (data: FormData) => Promise<void>;
    isLoading?: boolean;
}

export const ResourceForm = ({ initialData, onSubmit, isLoading }: ResourceFormProps) => {
    const {
        formData,
        handleChange,
        handleFileChange,
        getFormData,
        isEditing
    } = useAdminForm<any>({
        initialData: {
            title: initialData?.title || '',
            slug: initialData?.slug || '',
            description: initialData?.description || '',
            is_active: initialData?.is_active ?? true,
            id: initialData?.id
        },
        autoSlug: true
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(getFormData());
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[85vh] overflow-y-auto px-1 pr-1 custom-scrollbar">
            
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 space-y-4">
                    {/* Basic Info */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                           <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Resource Details</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Resource Title</label>
                                <input 
                                    required 
                                    type="text" 
                                    name="title" 
                                    value={formData.title} 
                                    onChange={handleChange} 
                                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-blue-500/20 outline-none text-xs font-bold" 
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">URL Slug</label>
                                <input 
                                    required 
                                    type="text" 
                                    name="slug" 
                                    value={formData.slug} 
                                    onChange={handleChange} 
                                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-blue-500/20 outline-none text-xs font-bold" 
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase text-slate-500">Short Description</label>
                            <textarea 
                                name="description" 
                                value={formData.description} 
                                onChange={handleChange} 
                                rows={3} 
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-blue-500/20 outline-none text-xs font-bold resize-none" 
                                placeholder="What is this resource about?"
                            />
                        </div>
                    </div>

                    {/* Media & Files */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                            <div className="flex items-center gap-2">
                                <ImageIcon size={14} className="text-blue-500" />
                                <label className="text-[10px] font-black uppercase text-slate-700">Thumbnail</label>
                            </div>
                            <input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => handleFileChange(e, 'thumbnail')} 
                                className="w-full text-[10px] text-slate-500 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-[9px] file:font-black file:bg-blue-50 file:text-blue-600 cursor-pointer" 
                            />
                            {initialData?.thumbnail && typeof initialData.thumbnail === 'string' && (
                                <p className="text-[8px] text-slate-400 truncate">Current: {initialData.thumbnail.split('/').pop()}</p>
                            )}
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                            <div className="flex items-center gap-2">
                                <FileText size={14} className="text-emerald-500" />
                                <label className="text-[10px] font-black uppercase text-slate-700">PDF Document</label>
                            </div>
                            <input 
                                type="file" 
                                accept="application/pdf"
                                required={!isEditing}
                                onChange={(e) => handleFileChange(e, 'pdf_file')} 
                                className="w-full text-[10px] text-slate-500 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-[9px] file:font-black file:bg-emerald-50 file:text-emerald-600 cursor-pointer" 
                            />
                             {initialData?.pdf_file && typeof initialData.pdf_file === 'string' && (
                                <p className="text-[8px] text-slate-400 truncate">Current: {initialData.pdf_file.split('/').pop()}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                                type="checkbox" 
                                name="is_active" 
                                checked={!!formData.is_active} 
                                onChange={handleChange} 
                                className="w-4 h-4 rounded text-blue-600 focus:ring-0 border-slate-300" 
                            />
                            <span className="text-[11px] font-black uppercase text-slate-600 tracking-wider">Active & Visible</span>
                        </label>
                    </div>
                </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full md:w-auto px-10 py-3 bg-slate-900 hover:bg-black text-white rounded-xl font-black uppercase tracking-wider text-[10px] shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                    <Save size={14} />
                    {isLoading ? 'Saving...' : isEditing ? 'Update Resource' : 'Create Resource'}
                </button>
            </div>
        </form>
    );
};
