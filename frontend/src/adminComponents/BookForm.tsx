import React, { useState, useEffect } from 'react';
import { Book, BookCategory } from '../utils/adminTypes';
import { Upload, X, FileText, ImageIcon, Layers } from 'lucide-react';
import { adminService } from '../api/adminService';
import { useAdminForm } from '../hooks/useAdminForm';

interface BookFormProps {
    initialData?: Partial<Book>;
    onSubmit: (data: FormData) => Promise<void>;
    isLoading?: boolean;
}

export const BookForm = ({ initialData, onSubmit, isLoading }: BookFormProps) => {
    const [categories, setCategories] = useState<BookCategory[]>([]);
    const [fetchingCategories, setFetchingCategories] = useState(true);

    const {
        formData,
        setFormData,
        files,
        previews,
        handleChange,
        handleFileChange,
        setPreviews,
        setFiles,
        getFormData,
        isEditing
    } = useAdminForm<any>({
        initialData: {
            title: initialData?.title || '',
            slug: initialData?.slug || '',
            category: initialData?.category || '',
            product_type: initialData?.product_type || 'DIGITAL',
            author: initialData?.author || '',
            description: initialData?.description || '',
            isbn: initialData?.isbn || '',
            released_date: initialData?.released_date || '',
            pages: initialData?.pages || 0,
            price: initialData?.price || 0,
            language: initialData?.language || 'Bengali',
            is_discounted: initialData?.is_discounted || false,
            discounted_price: initialData?.discounted_price || 0,
            discount_percentage: initialData?.discount_percentage || 0,
            is_featured: initialData?.is_featured || false,
            is_active: initialData?.is_active ?? true,
            preview_url: initialData?.preview_url || '',
            stock: initialData?.stock || 0,
            weight: initialData?.weight || 0,
            id: initialData?.id
        },
        autoSlug: true,
        autoDiscount: true
    });

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setFetchingCategories(true);
                const data = await adminService.getAdminBookCategories();
                setCategories(data);
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            } finally {
                setFetchingCategories(false);
            }
        };
        fetchCategories();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(getFormData());
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[85vh] overflow-y-auto px-1 pr-1 custom-scrollbar">
            {/* Type Selector */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg w-fit">
                {['DIGITAL', 'PHYSICAL'].map(type => (
                    <button
                        key={type}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, product_type: type }))}
                        className={`px-4 py-1.5 rounded-md text-[10px] font-black transition-all ${formData.product_type === type
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-400 hover:text-slate-600'
                            }`}
                    >
                        {type}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Basic Section */}
                <div className="space-y-3">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                         Basic Information
                    </h3>

                    <div className="space-y-3 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase text-slate-500">Book Title</label>
                            <input required name="title" value={formData.title} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold focus:ring-1 focus:ring-blue-500/20 outline-none" />
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase text-slate-500">URL Slug</label>
                            <input required name="slug" value={formData.slug} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold focus:ring-1 focus:ring-blue-500/20 outline-none" />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Category</label>
                                <select
                                    required
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold outline-none"
                                >
                                    <option value="">{fetchingCategories ? "..." : "Select"}</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Author</label>
                                <input required name="author" value={formData.author} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details Section */}
                <div className="space-y-3">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        Technical Details
                    </h3>

                    <div className="space-y-3 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">ISBN</label>
                                <input name="isbn" value={formData.isbn} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Release</label>
                                <input required type="date" name="released_date" value={formData.released_date} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Pages</label>
                                <input required type="number" name="pages" value={formData.pages} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Language</label>
                                <input required name="language" value={formData.language} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold" />
                            </div>
                        </div>

                        {formData.product_type === 'PHYSICAL' && (
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase text-slate-500">Stock</label>
                                    <input required type="number" name="stock" value={formData.stock} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase text-slate-500">Weight (kg)</label>
                                    <input required type="number" step="0.01" name="weight" value={formData.weight} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Description & Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-500">Product Description</label>
                    <textarea required name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold outline-none resize-none" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-500">Preview Link</label>
                    <input
                        type="url"
                        name="preview_url"
                        value={formData.preview_url}
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold outline-none"
                    />
                </div>
            </div>

            {/* Pricing Section - Flattened */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h3 className="text-[10px] font-black tracking-widest text-slate-500 uppercase">Pricing & Visibility</h3>
                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" name="is_featured" checked={!!formData.is_featured} onChange={handleChange} className="w-4 h-4 rounded text-blue-600 focus:ring-0" />
                            <span className="text-[9px] font-black uppercase">Featured</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" name="is_active" checked={!!formData.is_active} onChange={handleChange} className="w-4 h-4 rounded text-blue-600 focus:ring-0" />
                            <span className="text-[9px] font-black uppercase">Active</span>
                        </label>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase text-slate-500">Base Price (৳)</label>
                        <input required type="number" name="price" value={formData.price} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-black" />
                    </div>

                    <div className="md:col-span-2 p-3 bg-white border border-slate-200 rounded-lg space-y-3">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" name="is_discounted" checked={!!formData.is_discounted} onChange={handleChange} className="w-4 h-4 rounded text-rose-600" />
                            <span className="text-[10px] font-black uppercase text-slate-700">Apply Sale Price</span>
                        </label>

                        {formData.is_discounted && (
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <span className="text-[9px] font-black text-rose-500 uppercase">Off (%)</span>
                                    <input type="number" name="discount_percentage" value={formData.discount_percentage} onChange={handleChange} className="w-full px-3 py-1 bg-slate-50 border border-slate-200 rounded-md text-xs font-black text-rose-600" />
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[9px] font-black text-rose-500 uppercase">Final Price</span>
                                    <input type="number" name="discounted_price" value={formData.discounted_price} onChange={handleChange} className="w-full px-3 py-1 bg-slate-50 border border-slate-200 rounded-md text-xs font-black text-rose-600" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Assets */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase text-slate-400">Thumbnails</label>
                    <div className="grid grid-cols-2 gap-2">
                        <label className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-slate-200 rounded-lg bg-slate-50 cursor-pointer hover:bg-slate-100">
                             <Upload size={16} className="text-slate-300 mb-1"/>
                             <span className="text-[8px] font-black uppercase">Card Thumb</span>
                             <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'thumbnail')} />
                        </label>
                        <label className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-slate-200 rounded-lg bg-slate-50 cursor-pointer hover:bg-slate-100">
                             <Upload size={16} className="text-slate-300 mb-1"/>
                             <span className="text-[8px] font-black uppercase">Detail Cover</span>
                             <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'cover_image')} />
                        </label>
                    </div>
                </div>

                {formData.product_type === 'DIGITAL' && (
                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase text-slate-400">Asset File</label>
                        <div className="p-4 bg-slate-900 rounded-xl text-white">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex-1">
                                    <h4 className="text-[10px] font-black uppercase">E-Book File</h4>
                                    <p className="text-[8px] text-slate-400 uppercase">PDF / EPUB / MOBI</p>
                                </div>
                                <label className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-md text-[9px] font-black uppercase cursor-pointer">
                                    Browse
                                    <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'ebook_file')} />
                                </label>
                            </div>
                            {files.ebook_file && <p className="text-[9px] mt-2 text-blue-300 truncate">{files.ebook_file.name}</p>}
                        </div>
                    </div>
                )}
            </div>

            <div className="pt-2">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 bg-slate-900 hover:bg-black text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-md disabled:opacity-50"
                >
                    {isLoading ? 'SAVING...' : isEditing ? 'UPDATE PRODUCT' : 'PUBLISH TO CATALOG'}
                </button>
            </div>
        </form>
    );
};
