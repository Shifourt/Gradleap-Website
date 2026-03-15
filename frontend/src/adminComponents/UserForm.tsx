import React, { useState, useEffect } from 'react';

export interface UserData {
    id?: string;
    name: string;
    email: string;
    status: 'Active' | 'Inactive' | 'On Leave';
    password?: string;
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
        password: '', // Only used for creation or explicit reset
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
            setFormData({ first_name: '', last_name: '', email: '', status: 'Active', password: '' });
        }
    }, [initialData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const dataToSubmit = { ...formData };
        if (!dataToSubmit.password) {
            delete dataToSubmit.password;
        }
        await onSubmit(dataToSubmit);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                    <input
                        required
                        type="text"
                        name="first_name"
                        value={formData.first_name || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="e.g. John"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                    <input
                        required
                        type="text"
                        name="last_name"
                        value={formData.last_name || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="e.g. Doe"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input
                    required
                    type="email"
                    name="email"
                    value={formData.email || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                    placeholder="e.g. john@example.com"
                />
            </div>

            {!initialData && (
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                    <input
                        required={!initialData}
                        type="password"
                        name="password"
                        value={formData.password || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="••••••••"
                    />
                </div>
            )}

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                <select
                    name="status"
                    value={formData.status || 'Active'}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    {isInstructor && <option value="On Leave">On Leave</option>}
                </select>
            </div>

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 mt-6">
                <button
                    type="submit"
                    disabled={isLoading}
                    className={`px-6 py-2 text-white rounded-xl text-sm font-semibold transition-all shadow-lg disabled:opacity-50 ${isInstructor ? 'bg-purple-600 hover:bg-purple-700 shadow-purple-900/20' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-900/20'}`}
                >
                    {isLoading ? 'Saving...' : `Save ${isInstructor ? 'Instructor' : 'Student'}`}
                </button>
            </div>
        </form>
    );
};
