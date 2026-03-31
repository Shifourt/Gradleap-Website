import React, { useState, useEffect } from 'react';

export interface CategoryData {
    id?: string;
    name: string;
    slug: string;
}

interface CategoryFormProps {
    initialData?: CategoryData;
    onSubmit: (data: Partial<CategoryData>) => Promise<void>;
    isLoading?: boolean;
}

const slugify = (text: string) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')     // Replace spaces with -
        .replace(/[^\w-]+/g, '')  // Remove all non-word chars
        .replace(/--+/g, '-');    // Replace multiple - with single -
};

export const CategoryForm = ({ initialData, onSubmit, isLoading }: CategoryFormProps) => {
    const [formData, setFormData] = useState<Partial<CategoryData>>({
        name: initialData?.name || '',
        slug: initialData?.slug || '',
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name,
                slug: initialData.slug,
            });
        } else {
            setFormData({ name: '', slug: '' });
        }
    }, [initialData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(formData);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        
        if (name === 'name') {
            setFormData(prev => ({
                ...prev,
                name: value,
                slug: slugify(value)
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category Name</label>
                <input
                    required
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                    placeholder="e.g. Web Development"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Slug</label>
                <input
                    required
                    type="text"
                    name="slug"
                    value={formData.slug || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                    placeholder="e.g. web-development"
                />
            </div>

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 mt-6">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20 disabled:opacity-50"
                >
                    {isLoading ? 'Saving...' : 'Save Category'}
                </button>
            </div>
        </form>
    );
};
