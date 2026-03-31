import React, { useState, useEffect } from 'react';
import { Coupon, Course, Book } from '../utils/adminTypes';
import { getAdminCourses, getAdminBooks } from '../api/adminService';
import { Save, Calendar, Percent, DollarSign, Search, X } from 'lucide-react';

interface CouponFormProps {
    initialData?: Partial<Coupon>;
    onSubmit: (data: Partial<Coupon>) => Promise<void>;
    isLoading?: boolean;
}

export const CouponForm = ({ initialData, onSubmit, isLoading }: CouponFormProps) => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [books, setBooks] = useState<Book[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState<Partial<Coupon>>({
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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

        setFormData(prev => ({
            ...prev,
            [name]: ['discount_value', 'min_purchase', 'usage_limit'].includes(name) ? (val === '' ? undefined : Number(val)) : val
        }));
    };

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
        await onSubmit(formData);
    };

    const filteredCourses = courses.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()));
    const filteredBooks = books.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Side: Configuration */}
                <div className="space-y-6">
                    <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4">Basic Configuration</h3>

                        <div>
                            <label className="block text-xs font-black uppercase text-slate-500 mb-1.5 ml-1">Promo Code</label>
                            <input
                                required
                                name="code"
                                value={formData.code}
                                onChange={handleChange}
                                placeholder="e.g. RAMADAN25"
                                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all uppercase"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-black uppercase text-slate-500 mb-1.5 ml-1">Discount Type</label>
                                <select
                                    name="discount_type"
                                    value={formData.discount_type}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                                >
                                    <option value="PERCENTAGE">Percentage (%)</option>
                                    <option value="FIXED">Fixed Amount (৳)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-black uppercase text-slate-500 mb-1.5 ml-1">
                                    {formData.discount_type === 'PERCENTAGE' ? 'Discount (%)' : 'Amount (৳)'}
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                        {formData.discount_type === 'PERCENTAGE' ? <Percent className="w-4 h-4" /> : <DollarSign className="w-4 h-4" />}
                                    </div>
                                    <input
                                        required
                                        type="number"
                                        name="discount_value"
                                        value={formData.discount_value}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/10 outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-black uppercase text-slate-500 mb-1.5 ml-1">Min Purchase (৳)</label>
                                <input
                                    type="number"
                                    name="min_purchase"
                                    value={formData.min_purchase}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/10 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black uppercase text-slate-500 mb-1.5 ml-1">Usage Limit</label>
                                <input
                                    type="number"
                                    name="usage_limit"
                                    value={formData.usage_limit || ''}
                                    onChange={handleChange}
                                    placeholder="Unlimited"
                                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/10 outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-blue-50/30 border border-blue-100 rounded-2xl space-y-4">
                        <h3 className="text-sm font-bold text-blue-900 border-b border-blue-100 pb-2 mb-4">Validity & Status</h3>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="block text-[10px] font-black uppercase text-blue-500 ml-1">Start Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                                    <input
                                        required
                                        type="datetime-local"
                                        name="valid_from"
                                        value={formData.valid_from}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-3 py-2 bg-white border border-blue-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500/10 outline-none"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-[10px] font-black uppercase text-blue-500 ml-1">End Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-400" />
                                    <input
                                        required
                                        type="datetime-local"
                                        name="valid_to"
                                        value={formData.valid_to}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-3 py-2 bg-white border border-blue-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500/10 outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <label className="flex items-center gap-3 p-3 bg-white border border-blue-100 rounded-xl cursor-pointer group hover:bg-blue-50 transition-colors">
                            <input
                                type="checkbox"
                                name="active"
                                checked={formData.active}
                                onChange={handleChange}
                                className="w-5 h-5 rounded-lg text-blue-600 focus:ring-0 border-slate-200"
                            />
                            <div className="flex flex-col">
                                <span className="text-xs font-black text-slate-700">Coupon is Active</span>
                                <span className="text-[10px] text-slate-400 font-medium">Toggle to enable/disable this code instantly</span>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Right Side: Assignment */}
                <div className="flex flex-col h-full bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden min-h-[500px]">
                    <div className="p-4 border-b border-slate-200 bg-white">
                        <h3 className="text-sm font-bold text-slate-900 mb-1">Applicable Items</h3>
                        <p className="text-[10px] text-slate-400 font-medium mb-3">Leave empty for "Sitewide" discount</p>

                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search courses or books..."
                                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                        <div className="flex flex-wrap gap-2 mb-4">
                            {formData.courses?.map(id => {
                                const c = courses.find(x => x.id === id);
                                return (
                                    <div key={id} className="inline-flex items-center gap-1.5 px-2 py-1 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase">
                                        {c?.title || id}
                                        <button type="button" onClick={() => toggleItem('courses', id)} className="hover:text-rose-200"><X className="w-3 h-3" /></button>
                                    </div>
                                );
                            })}
                            {formData.books?.map(id => {
                                const b = books.find(x => x.id === id);
                                return (
                                    <div key={id} className="inline-flex items-center gap-1.5 px-2 py-1 bg-emerald-600 text-white rounded-lg text-[10px] font-black uppercase">
                                        {b?.title || id}
                                        <button type="button" onClick={() => toggleItem('books', id)} className="hover:text-rose-200"><X className="w-3 h-3" /></button>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Courses List */}
                        {filteredCourses.length > 0 && (
                            <div className="space-y-2">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Courses</h4>
                                {filteredCourses.map(course => (
                                    <div
                                        key={course.id}
                                        onClick={() => toggleItem('courses', course.id)}
                                        className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${formData.courses?.includes(course.id)
                                            ? 'bg-blue-50 border-blue-200 text-blue-700'
                                            : 'bg-white border-slate-100 hover:border-slate-200 text-slate-600'
                                            }`}
                                    >
                                        <span className="text-xs font-bold truncate pr-2">{course.title}</span>
                                        {formData.courses?.includes(course.id) && <Save className="w-3 h-3" />}
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Books List */}
                        {filteredBooks.length > 0 && (
                            <div className="space-y-2 pt-4">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Books</h4>
                                {filteredBooks.map(book => (
                                    <div
                                        key={book.id}
                                        onClick={() => toggleItem('books', book.id)}
                                        className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${formData.books?.includes(book.id)
                                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                            : 'bg-white border-slate-100 hover:border-slate-200 text-slate-600'
                                            }`}
                                    >
                                        <span className="text-xs font-bold truncate pr-2">{book.title}</span>
                                        {formData.books?.includes(book.id) && <Save className="w-3 h-3" />}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-[24px] font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 transition-all disabled:opacity-50 group flex items-center justify-center gap-2"
                >
                    {isLoading ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            <span>CREATING CODE...</span>
                        </>
                    ) : (
                        <>
                            <Save className="w-5 h-5" />
                            <span>PUBLISH PROMO CODE</span>
                        </>
                    )}
                </button>
            </div>
        </form>
    );
};
