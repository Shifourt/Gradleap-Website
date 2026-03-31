import React, { useState, useEffect } from 'react';
import { Book, BookCategory } from '../utils/adminTypes';
import { Upload, X, FileText, ImageIcon, Layers } from 'lucide-react';
import { adminService } from '../api/adminService';

interface BookFormProps {
    initialData?: Partial<Book>;
    onSubmit: (data: FormData) => Promise<void>;
    isLoading?: boolean;
}

export const BookForm = ({ initialData, onSubmit, isLoading }: BookFormProps) => {
    const [categories, setCategories] = useState<BookCategory[]>([]);
    const [fetchingCategories, setFetchingCategories] = useState(true);
    const [formData, setFormData] = useState<any>({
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
        is_active: initialData?.is_active || true,
        preview_url: initialData?.preview_url || '',
        stock: initialData?.stock || 0,
        weight: initialData?.weight || 0,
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

    const [files, setFiles] = useState<{ [key: string]: File | null }>({
        thumbnail: null,
        cover_image: null,
        ebook_file: null,
    });

    const [previews, setPreviews] = useState<{ [key: string]: string }>({
        thumbnail: typeof initialData?.thumbnail === 'string' ? initialData.thumbnail : '',
        cover_image: typeof initialData?.cover_image === 'string' ? initialData.cover_image : '',
    });

    useEffect(() => {
        if (!initialData && formData.title) {
            setFormData(prev => ({
                ...prev,
                slug: prev.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
            }));
        }
    }, [formData.title, initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target as any;

        if (type === 'checkbox') {
            setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: ['price', 'stock', 'pages', 'weight', 'discounted_price', 'discount_percentage'].includes(name)
                    ? parseFloat(value) || 0
                    : value
            }));
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
        const file = e.target.files?.[0] || null;
        setFiles(prev => ({ ...prev, [field]: file }));

        if (file && (field === 'thumbnail' || field === 'cover_image')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviews(prev => ({ ...prev, [field]: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = new FormData();

        Object.entries(formData).forEach(([key, value]) => {
            if (key === 'discounted_price' && !formData.is_discounted) {
                data.append(key, '0');
            } else if (key === 'discount_percentage' && !formData.is_discounted) {
                data.append(key, '0');
            } else {
                data.append(key, String(value));
            }
        });

        Object.entries(files).forEach(([key, file]) => {
            if (file) data.append(key, file);
        });

        await onSubmit(data);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 max-h-[80vh] overflow-y-auto px-1 pr-4 custom-scrollbar">
            {/* Type Selector */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl w-fit">
                {['DIGITAL', 'PHYSICAL'].map(type => (
                    <button
                        key={type}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, product_type: type }))}
                        className={`px-6 py-2 rounded-xl border border-slate-200 text-xs font-black transition-all ${formData.product_type === type
                            ? 'bg-white text-blue-600 shadow-sm'
                            : 'text-slate-400 hover:text-slate-600'
                            }`}
                    >
                        {type}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Section */}
                <div className="space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Layers className="w-4 h-4" /> Basic Information
                    </h3>

                    <div className="space-y-4 p-6 bg-slate-50/50 border border-slate-100 rounded-3xl">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Book Title</label>
                            <input required name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                        </div>

                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Slug</label>
                            <input required name="slug" value={formData.slug} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Category</label>
                                <select
                                    required
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-bold appearance-none cursor-pointer"
                                >
                                    <option value="">{fetchingCategories ? "Loading..." : "Select Category"}</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Author</label>
                                <input required name="author" value={formData.author} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details Section */}
                <div className="space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <FileText className="w-4 h-4" /> Technical Details
                    </h3>

                    <div className="space-y-4 p-6 bg-slate-50/50 border border-slate-100 rounded-3xl">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">ISBN (Optional)</label>
                                <input name="isbn" value={formData.isbn} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold" />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Release Date</label>
                                <input required type="date" name="released_date" value={formData.released_date} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Pages</label>
                                <input required type="number" name="pages" value={formData.pages} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold" />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Language</label>
                                <input required name="language" value={formData.language} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold" />
                            </div>
                        </div>

                        {formData.product_type === 'PHYSICAL' && (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Stock</label>
                                    <input required type="number" name="stock" value={formData.stock} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Weight (kg)</label>
                                    <input required type="number" step="0.01" name="weight" value={formData.weight} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Description Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                <div className="space-y-4">
                    <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Description</label>
                    <textarea required name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-3xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all resize-none" placeholder="Write a compelling description..." />
                </div>
                <div className="space-y-4">
                    <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Preview URL (External Link)</label>
                    <input
                        type="url"
                        name="preview_url"
                        value={formData.preview_url}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-3xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                        placeholder="https://example.com/preview"
                    />
                    <p className="text-[9px] text-slate-400 font-medium italic ml-2">Students can view a sample or partial content via this link.</p>
                </div>
            </div>

            {/* Pricing Section */}
            <div className="p-8 bg-blue-50/30 border border-blue-100/50 rounded-[40px] space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-blue-900 uppercase tracking-widest">Pricing & Status</h3>
                    <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" name="is_featured" checked={formData.is_featured} onChange={handleChange} className="w-5 h-5 rounded-lg text-blue-600 focus:ring-0 border-slate-300" />
                            <span className="text-[10px] font-black uppercase text-slate-600">Featured Product</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" name="is_active" checked={formData.is_active} onChange={handleChange} className="w-5 h-5 rounded-lg text-blue-600 focus:ring-0 border-slate-300" />
                            <span className="text-[10px] font-black uppercase text-slate-600">Is Active</span>
                        </label>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Base Price (৳)</label>
                            <input required type="number" name="price" value={formData.price} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold outline-none ring-2 ring-blue-500/5" />
                        </div>
                    </div>

                    <div className="md:col-span-2 p-6 bg-white border border-blue-100 rounded-3xl space-y-4 shadow-sm">
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" name="is_discounted" checked={formData.is_discounted} onChange={handleChange} className="w-5 h-5 rounded-lg text-blue-600" />
                                <span className="text-[10px] font-black uppercase text-slate-600 underline decoration-blue-200 decoration-2 underline-offset-4">Enable Discount</span>
                            </label>
                        </div>

                        {formData.is_discounted && (
                            <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5">Discount %</label>
                                    <input type="number" name="discount_percentage" value={formData.discount_percentage} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5">Discount Price (৳)</label>
                                    <input type="number" name="discounted_price" value={formData.discounted_price} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Media Section */}
            <div className="space-y-6">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" /> Visual Assets
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <span className="text-[10px] font-black uppercase text-slate-500 ml-1">Thumbnail (Card View)</span>
                        <div className="relative aspect-video rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-blue-300 transition-all group overflow-hidden">
                            {previews.thumbnail ? (
                                <>
                                    <img src={previews.thumbnail} className="w-full h-full object-cover" />
                                    <button onClick={() => setPreviews(prev => ({ ...prev, thumbnail: '' }))} className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-4 h-4 text-rose-500" /></button>
                                </>
                            ) : (
                                <label className="flex flex-col items-center justify-center w-full h-full cursor-pointer">
                                    <Upload className="w-8 h-8 text-slate-300 mb-2" />
                                    <span className="text-[10px] font-black text-slate-400">UPLOAD THUMBNAIL</span>
                                    <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'thumbnail')} accept="image/*" />
                                </label>
                            )}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <span className="text-[10px] font-black uppercase text-slate-500 ml-1">Cover Image (Detail View)</span>
                        <div className="relative aspect-video rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-blue-300 transition-all group overflow-hidden">
                            {previews.cover_image ? (
                                <>
                                    <img src={previews.cover_image} className="w-full h-full object-cover" />
                                    <button onClick={() => setPreviews(prev => ({ ...prev, cover_image: '' }))} className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-4 h-4 text-rose-500" /></button>
                                </>
                            ) : (
                                <label className="flex flex-col items-center justify-center w-full h-full cursor-pointer">
                                    <Upload className="w-8 h-8 text-slate-300 mb-2" />
                                    <span className="text-[10px] font-black text-slate-400">UPLOAD COVER</span>
                                    <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'cover_image')} accept="image/*" />
                                </label>
                            )}
                        </div>
                    </div>
                </div>

                {formData.product_type === 'DIGITAL' && (
                    <div className="p-8 bg-slate-900 rounded-[40px] text-white">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <FileText className="w-6 h-6 text-blue-400" />
                                <div>
                                    <h4 className="text-sm font-black uppercase tracking-tight">E-Book File</h4>
                                    <p className="text-[10px] text-slate-400 font-medium">PDF, EPUB or MOBI formats supported</p>
                                </div>
                            </div>
                            <label className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl text-[10px] font-black uppercase cursor-pointer transition-colors">
                                Choose File
                                <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'ebook_file')} accept=".pdf,.epub,.mobi" />
                            </label>
                        </div>
                        {files.ebook_file && (
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                                <span className="text-xs font-medium text-slate-300">{files.ebook_file.name}</span>
                                <button type="button" onClick={() => setFiles(prev => ({ ...prev, ebook_file: null }))}><X className="w-4 h-4 text-slate-500 hover:text-rose-400" /></button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="pt-8 border-t border-slate-100">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-[24px] font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                    {isLoading ? (
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            <span>PROCESSING...</span>
                        </div>
                    ) : (
                        <span>PUBLISH BOOK TO CATALOG</span>
                    )}
                </button>
            </div>
        </form>
    );
};
