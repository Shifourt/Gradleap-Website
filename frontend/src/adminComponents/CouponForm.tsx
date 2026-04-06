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
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Side: Configuration */}
                <div className="space-y-6">
                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2rem] space-y-6 shadow-sm">
                        <div className="flex items-center gap-3 border-b border-slate-200 pb-4 mb-2">
                             <div className="p-2 bg-blue-600 text-white rounded-xl"><DollarSign size={20}/></div>
                             <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">Standard Config</h3>
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-[10px] font-black uppercase text-slate-500 ml-1">Promo Code Name</label>
                            <input required name="code" value={formData.code} onChange={handleChange} placeholder="e.g. RAMADAN25" className="w-full px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all uppercase" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="block text-[10px] font-black uppercase text-slate-500 ml-1">Type</label>
                                <select name="discount_type" value={formData.discount_type} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/5 outline-none transition-all cursor-pointer font-black">
                                    <option value="PERCENTAGE">Value (%)</option>
                                    <option value="FIXED">Fixed (৳)</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-[10px] font-black uppercase text-slate-500 ml-1">
                                    {formData.discount_type === 'PERCENTAGE' ? 'Value (%)' : 'Amount (৳)'}
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-600">
                                        {formData.discount_type === 'PERCENTAGE' ? <Percent size={14} className="stroke-[3]"/> : <span className="font-black text-sm">৳</span>}
                                    </div>
                                    <input required type="number" name="discount_value" value={formData.discount_value} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black focus:ring-4 focus:ring-blue-500/5 outline-none" />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="block text-[10px] font-black uppercase text-slate-500 ml-1">Min Purchase</label>
                                <input type="number" name="min_purchase" value={formData.min_purchase} onChange={handleChange} className="w-full px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black outline-none" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-[10px] font-black uppercase text-slate-500 ml-1">Usage Limit</label>
                                <input type="number" name="usage_limit" value={formData.usage_limit || ''} onChange={handleChange} placeholder="Infinity" className="w-full px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black outline-none placeholder:italic" />
                            </div>
                        </div>
                    </div>

                    <div className="p-8 bg-blue-600 rounded-[2.5rem] space-y-6 shadow-xl shadow-blue-500/10 border border-blue-500">
                        <h3 className="text-sm font-black text-white border-b border-blue-400 pb-3 mb-2 uppercase tracking-widest">Validity Control</h3>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="block text-[10px] font-black uppercase text-blue-200 ml-1">Starts On</label>
                                <input required type="datetime-local" name="valid_from" value={formData.valid_from} onChange={handleChange} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-xs font-bold text-white focus:bg-white focus:text-slate-900 outline-none transition-all" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-[10px] font-black uppercase text-blue-200 ml-1">Expires On</label>
                                <input required type="datetime-local" name="valid_to" value={formData.valid_to} onChange={handleChange} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-xs font-bold text-white focus:bg-white focus:text-slate-900 outline-none transition-all" />
                            </div>
                        </div>

                        <label className="flex items-center gap-4 p-4 bg-white/10 border border-white/10 rounded-2xl cursor-pointer group hover:bg-white/20 transition-all active:scale-[0.98]">
                            <input type="checkbox" name="active" checked={!!formData.active} onChange={handleChange} className="w-6 h-6 rounded-lg bg-blue-500 border-blue-400 checked:bg-emerald-500 focus:ring-0 transition-all" />
                            <div className="flex flex-col">
                                <span className="text-xs font-black text-white uppercase tracking-tight">Enable Coupon</span>
                                <span className="text-[10px] text-blue-100 font-medium opacity-80">Toggle instant availability</span>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Right Side: Assignment */}
                <div className="flex flex-col h-full bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden min-h-[500px] shadow-sm">
                    <div className="p-8 border-b border-slate-100">
                        <div className="flex items-center justify-between mb-4">
                             <div>
                                <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Assign Scope</h3>
                                <p className="text-[10px] text-slate-400 font-bold italic mt-0.5">Empty = Site-wide applicability</p>
                             </div>
                             <Layers size={21} className="text-slate-300"/>
                        </div>

                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search for products..." className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/5 transition-all outline-none" />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar bg-slate-50/30">
                        <div className="flex flex-wrap gap-2 mb-2">
                            {(formData.courses || []).map((id: string) => {
                                const c = courses.find(x => x.id === id);
                                return (
                                    <div key={id} className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-full text-[9px] font-black uppercase animate-in zoom-in-95 shadow-sm shadow-blue-500/20">
                                        <span>{c?.title || 'Course...'}</span>
                                        <button type="button" onClick={() => toggleItem('courses', id)} className="hover:text-rose-200 bg-white/20 rounded-full p-0.5"><X size={10}/></button>
                                    </div>
                                );
                            })}
                            {(formData.books || []).map((id: string) => {
                                const b = books.find(x => String(x.id) === String(id));
                                return (
                                    <div key={id} className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-600 text-white rounded-full text-[9px] font-black uppercase animate-in zoom-in-95 shadow-sm shadow-emerald-500/20">
                                        <span>{b?.title || 'Book...'}</span>
                                        <button type="button" onClick={() => toggleItem('books', id)} className="hover:text-rose-200 bg-white/20 rounded-full p-0.5"><X size={10}/></button>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Items Grouped */}
                        <div className="space-y-6">
                            {filteredCourses.length > 0 && (
                                <div className="space-y-3">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Course Catalog</h4>
                                    <div className="grid grid-cols-1 gap-2">
                                        {filteredCourses.map(course => (
                                            <div key={course.id} onClick={() => toggleItem('courses', course.id)} className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${formData.courses?.includes(course.id) ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-slate-100 hover:border-blue-200 text-slate-600'}`}>
                                                <span className="text-xs font-black truncate pr-4">{course.title}</span>
                                                {formData.courses?.includes(course.id) ? <X size={14} className="opacity-60"/> : <Plus size={14} className="opacity-0 group-hover:opacity-60"/>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {filteredBooks.length > 0 && (
                                <div className="space-y-3">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1 text-emerald-600/60">Product Inventory</h4>
                                    <div className="grid grid-cols-1 gap-2">
                                        {filteredBooks.map(book => (
                                            <div key={book.id} onClick={() => toggleItem('books', String(book.id))} className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${formData.books?.includes(String(book.id)) ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg' : 'bg-white border-slate-100 hover:border-emerald-200 text-slate-600'}`}>
                                                <span className="text-xs font-black truncate pr-4">{book.title}</span>
                                                {formData.books?.includes(String(book.id)) ? <X size={14} className="opacity-60"/> : <Plus size={14} className="opacity-0 group-hover:opacity-60"/>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-8 border-t border-slate-100">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-5 bg-slate-900 hover:bg-black text-white rounded-[2rem] font-black uppercase tracking-widest shadow-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all disabled:opacity-50"
                >
                    {isLoading ? (
                        <div className="flex items-center gap-2">
                             <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                             <span>SYNCING...</span>
                        </div>
                    ) : (
                        <>
                            <Save size={20}/>
                            <span>{isEditing ? 'COMMIT UPDATES' : 'GENERATE PROMO CODE'}</span>
                        </>
                    )}
                </button>
            </div>
        </form>
    );
};
