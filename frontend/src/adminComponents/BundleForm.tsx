import React, { useState, useEffect } from 'react';
import { Bundle, Course, Book } from '../utils/adminTypes';
import { adminService } from '../api/adminService';
import { X } from 'lucide-react';

interface BundleFormProps {
    initialData?: Partial<Bundle>;
    onSubmit: (data: FormData) => Promise<void>;
    isLoading?: boolean;
}

export const BundleForm = ({ initialData, onSubmit, isLoading }: BundleFormProps) => {
    // 🛡️ Standardizing Form State
    const [title, setTitle] = useState(initialData?.title || '');
    const [slug, setSlug] = useState(initialData?.slug || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [discount, setDiscount] = useState(Number(initialData?.discount_percentage || 0));
    const [isActive, setIsActive] = useState(initialData?.is_active ?? true);
    const [thumbnail, setThumbnail] = useState<File | null>(null);
    const [isAutoSlug, setIsAutoSlug] = useState(!initialData?.slug);

    const generateSlug = (text: string) => {
        return text
            .toLowerCase()
            .replace(/[^\w ]+/g, '')
            .replace(/ +/g, '-');
    };

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setTitle(val);
        if (isAutoSlug) {
            setSlug(generateSlug(val));
        }
    };

    const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSlug(e.target.value);
        setIsAutoSlug(false); // Stop auto-generation if user edits manually
    };
    
    const [selectedCourses, setSelectedCourses] = useState<string[]>(
        initialData?.courses?.map(c => typeof c === 'object' ? String(c.id) : String(c)) || []
    );
    const [selectedBooks, setSelectedBooks] = useState<string[]>(
        initialData?.books?.map(b => typeof b === 'object' ? String(b.id) : String(b)) || []
    );

    const [allCourses, setAllCourses] = useState<Course[]>([]);
    const [allBooks, setAllBooks] = useState<Book[]>([]);

    useEffect(() => {
        const load = async () => {
            try {
                const [c, b] = await Promise.all([adminService.getAdminCourses(), adminService.getAdminBooks()]);
                setAllCourses(c);
                setAllBooks(b);
            } catch (err) { console.error(err); }
        };
        load();
    }, []);

    // Price Calculation Logic
    const currentCourses = allCourses.filter(c => selectedCourses.includes(String(c.id)));
    const currentBooks = allBooks.filter(b => selectedBooks.includes(String(b.id)));
    
    const subtotal = [...currentCourses, ...currentBooks].reduce((sum, item) => {
        const p = typeof item.price === 'string' ? parseFloat(item.price) : item.price;
        const dp = typeof (item as any).discountedPrice === 'string' ? parseFloat((item as any).discountedPrice) : (item as any).discountedPrice;
        return sum + ((item as any).is_discounted ? (dp || p) : p || 0);
    }, 0);

    const savings = (subtotal * discount) / 100;
    const finalPrice = subtotal - savings;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const fd = new FormData();
        fd.append('title', title);
        fd.append('slug', slug);
        fd.append('description', description);
        fd.append('discount_percentage', String(discount)); // 🛡️ CRITICAL FIX
        fd.append('is_active', String(isActive));
        if (thumbnail) fd.append('thumbnail', thumbnail);
        
        // Handle Arrays properly for DRF
        selectedCourses.forEach(id => fd.append('courses', id));
        selectedBooks.forEach(id => fd.append('books', id));

        await onSubmit(fd);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-5 border rounded-lg">
                <div className="space-y-4">
                    <h4 className="font-bold border-b pb-1">Essential Details</h4>
                    <div>
                        <label className="block text-xs text-slate-500 mb-1">Bundle Title</label>
                        <input required value={title} onChange={handleTitleChange} className="w-full border px-3 py-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-xs text-slate-500 mb-1">Slug</label>
                        <input required value={slug} onChange={handleSlugChange} className="w-full border px-3 py-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-xs text-slate-500 mb-1">Thumbnail</label>
                        <input type="file" onChange={(e) => setThumbnail(e.target.files?.[0] || null)} className="w-full text-xs" />
                    </div>
                </div>

                <div className="space-y-4">
                    <h4 className="font-bold border-b pb-1">Pricing & Status</h4>
                    <div>
                        <label className="block text-xs text-slate-500 mb-1">Discount %</label>
                        <input type="number" value={discount} onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)} className="w-full border px-3 py-2 rounded" />
                    </div>
                    <div className="bg-slate-50 p-4 rounded space-y-1">
                        <div className="flex justify-between"><span>Original:</span> <span className="line-through">৳{subtotal.toFixed(0)}</span></div>
                        <div className="flex justify-between text-emerald-600 font-bold"><span>Saving:</span> <span>- ৳{savings.toFixed(0)}</span></div>
                        <div className="flex justify-between text-lg font-black border-t pt-1"><span>Total:</span> <span>৳{finalPrice.toFixed(0)}</span></div>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
                        <span>Is Active</span>
                    </label>
                </div>
            </div>

            <div className="bg-white p-5 border rounded-lg space-y-4">
                <h4 className="font-bold border-b pb-1">Included Products</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="block text-xs text-slate-500">Pick Courses</label>
                        <select value="" onChange={(e) => e.target.value && setSelectedCourses(p => [...new Set([...p, e.target.value])])} className="w-full border px-3 py-2 rounded">
                            <option value="">Select a course...</option>
                            {allCourses.filter(c => !selectedCourses.includes(String(c.id))).map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                        </select>
                        <div className="flex flex-wrap gap-2">
                            {currentCourses.map(c => (
                                <span key={c.id} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs flex items-center gap-1">
                                    {c.title} <X size={12} className="cursor-pointer" onClick={() => setSelectedCourses(p => p.filter(id => id !== String(c.id)))} />
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="block text-xs text-slate-500">Pick Books</label>
                        <select value="" onChange={(e) => e.target.value && setSelectedBooks(p => [...new Set([...p, e.target.value])])} className="w-full border px-3 py-2 rounded">
                            <option value="">Select a book...</option>
                            {allBooks.filter(b => !selectedBooks.includes(String(b.id))).map(b => <option key={b.id} value={b.id}>{b.title}</option>)}
                        </select>
                        <div className="flex flex-wrap gap-2">
                            {currentBooks.map(b => (
                                <span key={b.id} className="bg-amber-50 text-amber-700 px-2 py-1 rounded text-xs flex items-center gap-1">
                                    {b.title} <X size={12} className="cursor-pointer" onClick={() => setSelectedBooks(p => p.filter(id => id !== String(b.id)))} />
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <label className="block text-xs text-slate-500 mb-1">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="w-full border px-3 py-2 rounded" />
            </div>

            <button type="submit" disabled={isLoading} className="w-full bg-slate-900 text-white py-4 rounded font-bold uppercase tracking-widest disabled:opacity-50">
                {isLoading ? "Saving..." : (initialData?.id ? "Update Bundle" : "Create Bundle")}
            </button>
        </form>
    );
};
