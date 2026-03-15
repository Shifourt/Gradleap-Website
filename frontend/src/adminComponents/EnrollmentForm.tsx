import React, { useState, useEffect } from 'react';

export interface EnrollmentData {
    id?: string;
    student: string;  // Should ideally be an ID dropdown from backend, but string for UI sake right now
    course: string;   // Dropdown of courses
    status: 'Active' | 'Completed' | 'Cancelled';
}

interface EnrollmentFormProps {
    initialData?: EnrollmentData;
    onSubmit: (data: Partial<EnrollmentData>) => Promise<void>;
    isLoading?: boolean;
}

export const EnrollmentForm = ({ initialData, onSubmit, isLoading }: EnrollmentFormProps) => {
    const [formData, setFormData] = useState<Partial<EnrollmentData>>({
        student: initialData?.student || '',
        course: initialData?.course || '',
        status: initialData?.status || 'Active',
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                student: initialData.student,
                course: initialData.course,
                status: initialData.status,
            });
        } else {
            setFormData({ student: '', course: '', status: 'Active' });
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
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Student</label>
                <input
                    required
                    type="text"
                    name="student"
                    value={formData.student || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                    placeholder="Student Name or ID"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Course</label>
                <input
                    required
                    type="text"
                    name="course"
                    value={formData.course || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                    placeholder="Course Name or ID"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                <select
                    name="status"
                    value={formData.status || 'Active'}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                >
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
            </div>

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 mt-6">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20 disabled:opacity-50"
                >
                    {isLoading ? 'Saving...' : 'Save Enrollment'}
                </button>
            </div>
        </form>
    );
};
