import React, { useState, useEffect } from 'react';
import { Coupon, Course, Book } from '../utils/adminTypes';
import { getAdminCourses, getAdminBooks } from '../api/adminService';
import { Save, Calendar, Percent, DollarSign, Search, X, Plus, Layers } from 'lucide-react';
import { useAdminForm } from '../hooks/useAdminForm';

interface CouponFormProps {
    initialData?: Partial<Coupon>;
    onSubmit: (data: Partial<Coupon>) => Promise<void>;
    isLoading?: boolean;
}

export const CouponForm = ({ initialData, onSubmit, isLoading }: CouponFormProps) => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [books, setBooks] = useState<Book[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const {
        formData,
        setFormData,
        handleChange,
        isEditing
    } = useAdminForm<any>({
        initialData: {
            code: initialData?.code || '',
            discount_type: initialData?.discount_type || 'PERCENTAGE',
            discount_value: initialData?.discount_value || 0,
            min_purchase: initialData?.min_purchase || 0,
            valid_from: initialData?.valid_from ? new Date(initialData.valid_from).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16),
            valid_to: initialData?.valid_to ? new Date(initialData.valid_to).toISOString().slice(0, 16) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16),
            active: initialData?.active ?? true,
            usage_limit: initialData?.usage_limit || undefined,
            courses: initialData?.courses || [],
            books: initialData?.books || [],
            id: initialData?.id
        }
    });

    useEffect(() => {
        const loadItems = async () => {
            try {
                const [coursesData, booksData] = await Promise.all([
                    getAdminCourses(),
                    getAdminBooks()
                ]);
                setCourses(coursesData);
                setBooks(booksData);
            } catch (err) {
                console.error("Failed to load items for coupon form", err);
            }
        };
        loadItems();
    }, []);

    const toggleItem = (type: 'courses' | 'books', id: string) => {
        setFormData(prev => {
            const current = [...(prev[type] || [])];
            const index = current.indexOf(id);
            if (index > -1) {
                current.splice(index, 1);
            } else {
                current.push(id);
            }
            return { ...prev, [type]: current };
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Coupon API expects JSON, not FormData
        await onSubmit(formData);
    };

    const filteredCourses = courses.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()));
    const filteredBooks = books.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[85vh] overflow-y-auto px-1 pr-1 custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left Side: Configuration */}
                <div className="space-y-4">
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                             <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Standard Configuration</h3>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase text-slate-500">Promo Code</label>
                            <input required name="code" value={formData.code} onChange={handleChange} placeholder="e.g. SAVE20" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-black uppercase outline-none" />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Type</label>
                                <select name="discount_type" value={formData.discount_type} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-black outline-none">
                                    <option value="PERCENTAGE">Value (%)</option>
                                    <option value="FIXED">Fixed (৳)</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">
                                    {formData.discount_type === 'PERCENTAGE' ? 'Value' : 'Amount'}
                                </label>
                                <input required type="number" name="discount_value" value={formData.discount_value} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-black outline-none" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Min Order</label>
                                <input type="number" name="min_purchase" value={formData.min_purchase} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-black outline-none" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-500">Usage Limit</label>
                                <input type="number" name="usage_limit" value={formData.usage_limit || ''} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-black outline-none" />
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-slate-900 rounded-xl space-y-4 text-white">
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-white/10 pb-2">Validity Control</h3>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-400">Valid From</label>
                                <input required type="datetime-local" name="valid_from" value={formData.valid_from} onChange={handleChange} className="w-full px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-[10px] font-black text-white outline-none" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-400">Valid To</label>
                                <input required type="datetime-local" name="valid_to" value={formData.valid_to} onChange={handleChange} className="w-full px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-[10px] font-black text-white outline-none" />
                            </div>
                        </div>

                        <label className="flex items-center gap-3 p-2 bg-white/5 border border-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition-colors">
                            <input type="checkbox" name="active" checked={!!formData.active} onChange={handleChange} className="w-4 h-4 rounded text-blue-500 focus:ring-0" />
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase leading-none">Enable Coupon</span>
                                <span className="text-[8px] text-slate-400 uppercase font-black">Ready for use</span>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Right Side: Assignment */}
                <div className="flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden min-h-[400px]">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Assign Scope</h3>
                            <span className="text-[8px] font-black text-slate-400 italic">Empty = All Products</span>
                        </div>

                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Filter catalog..." className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-black outline-none" />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                        <div className="flex flex-wrap gap-1.5 mb-2">
                            {(formData.courses || []).map((id: string) => {
                                const c = courses.find(x => x.id === id);
                                return (
                                    <div key={id} className="inline-flex items-center gap-1.5 px-2 py-1 bg-blue-600 text-white rounded text-[8px] font-black uppercase">
                                        <span>{c?.title || '...'}</span>
                                        <button type="button" onClick={() => toggleItem('courses', id)} className="hover:bg-white/20 rounded p-0.5"><X size={10}/></button>
                                    </div>
                                );
                            })}
                            {(formData.books || []).map((id: string) => {
                                const b = books.find(x => String(x.id) === String(id));
                                return (
                                    <div key={id} className="inline-flex items-center gap-1.5 px-2 py-1 bg-emerald-600 text-white rounded text-[8px] font-black uppercase">
                                        <span>{b?.title || '...'}</span>
                                        <button type="button" onClick={() => toggleItem('books', id)} className="hover:bg-white/20 rounded p-0.5"><X size={10}/></button>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="space-y-4">
                            {filteredCourses.length > 0 && (
                                <div className="space-y-1.5">
                                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Courses</h4>
                                    <div className="grid grid-cols-1 gap-1">
                                        {filteredCourses.map(course => (
                                            <div key={course.id} onClick={() => toggleItem('courses', course.id)} className={`px-3 py-2 rounded-lg border text-[10px] font-black cursor-pointer flex items-center justify-between transition-colors ${formData.courses?.includes(course.id) ? 'bg-blue-600 border-blue-600 text-white shadow-sm' : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-600'}`}>
                                                <span className="truncate pr-2">{course.title}</span>
                                                {formData.courses?.includes(course.id) ? <X size={12}/> : <Plus size={12} className="text-slate-300"/>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {filteredBooks.length > 0 && (
                                <div className="space-y-1.5">
                                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Books</h4>
                                    <div className="grid grid-cols-1 gap-1">
                                        {filteredBooks.map(book => (
                                            <div key={book.id} onClick={() => toggleItem('books', String(book.id))} className={`px-3 py-2 rounded-lg border text-[10px] font-black cursor-pointer flex items-center justify-between transition-colors ${formData.books?.includes(String(book.id)) ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm' : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-600'}`}>
                                                <span className="truncate pr-2">{book.title}</span>
                                                {formData.books?.includes(String(book.id)) ? <X size={12}/> : <Plus size={12} className="text-slate-300"/>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-2">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 bg-slate-900 hover:bg-black text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
                >
                    {isLoading ? 'SYNCING...' : isEditing ? 'COMMIT UPDATES' : 'GENERATE PROMO CODE'}
                </button>
            </div>
        </form>
    );
};
