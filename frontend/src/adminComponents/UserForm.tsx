import React, { useState, useEffect } from 'react';

export interface UserData {
    id?: string;
    name: string;
    email: string;
    status: 'Active' | 'Inactive' | 'On Leave';
    first_name?: string;
    last_name?: string;
}

interface UserFormProps {
    initialData?: UserData;
    onSubmit: (data: Partial<UserData>) => Promise<void>;
    isLoading?: boolean;
    isInstructor?: boolean;
}

export const UserForm = ({ initialData, onSubmit, isLoading, isInstructor = false }: UserFormProps) => {
    const [formData, setFormData] = useState<Partial<UserData>>({
        first_name: initialData?.first_name || (initialData?.name ? initialData.name.split(' ')[0] : ''),
        last_name: initialData?.last_name || (initialData?.name ? initialData.name.split(' ').slice(1).join(' ') : ''),
        email: initialData?.email || '',
        status: initialData?.status || 'Active',
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                first_name: initialData.first_name || (initialData.name ? initialData.name.split(' ')[0] : ''),
                last_name: initialData.last_name || (initialData.name ? initialData.name.split(' ').slice(1).join(' ') : ''),
                email: initialData.email,
                status: initialData.status,
            });
        } else {
            setFormData({ first_name: '', last_name: '', email: '', status: 'Active' });
        }
    }, [initialData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(formData);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-500">First Name</label>
                    <input
                        required
                        type="text"
                        name="first_name"
                        value={formData.first_name || ''}
                        onChange={handleChange}
                        className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:ring-1 focus:ring-blue-500/20 outline-none"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-500">Last Name</label>
                    <input
                        required
                        type="text"
                        name="last_name"
                        value={formData.last_name || ''}
                        onChange={handleChange}
                        className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:ring-1 focus:ring-blue-500/20 outline-none"
                    />
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-500">Email Address</label>
                <input
                    required
                    type="email"
                    name="email"
                    value={formData.email || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:ring-1 focus:ring-blue-500/20 outline-none"
                />
            </div>

            <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-500">Account Status</label>
                <select
                    name="status"
                    value={formData.status || 'Active'}
                    onChange={handleChange}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:ring-1 focus:ring-blue-500/20 outline-none"
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    {isInstructor && <option value="On Leave">On Leave</option>}
                </select>
            </div>

            <div className="pt-3 flex justify-end">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full md:w-auto px-6 py-2 bg-slate-900 text-white rounded-lg text-xs font-black uppercase tracking-widest hover:bg-black transition-all shadow-md disabled:opacity-50"
                >
                    {isLoading ? 'Saving...' : 'Save Member'}
                </button>
            </div>
        </form>
    );
};
