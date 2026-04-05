import React, { useState, useEffect } from 'react';
import { Instructor } from '../utils/adminTypes';
import { SmartImage } from '../components/SmartImage';

interface InstructorFormProps {
    initialData?: Instructor;
    onSubmit: (data: FormData) => Promise<void>;
    isLoading?: boolean;
}

export const InstructorForm = ({ initialData, onSubmit, isLoading }: InstructorFormProps) => {
    const [formData, setFormData] = useState<Partial<Instructor>>({
        name: initialData?.name || '',
        email: initialData?.email || '',
        phone: initialData?.phone || '',
        designation: initialData?.designation || 'Instructor',
        about: initialData?.about || '',
        bio: initialData?.bio || '',
        linkedin_url: initialData?.linkedin_url || '',
        status: initialData?.status || 'Active',
    });

    const [imagePreview, setImagePreview] = useState<string | null>(
        typeof initialData?.photo === 'string' ? initialData.photo : null
    );
    const [imageFile, setImageFile] = useState<File | null>(null);

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name,
                email: initialData.email,
                phone: initialData.phone,
                designation: initialData.designation,
                about: initialData.about,
                bio: initialData.bio,
                linkedin_url: initialData.linkedin_url,
                status: initialData.status,
            });
            setImagePreview(typeof initialData.photo === 'string' ? initialData.photo : null);
        }
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // If it's a new instructor, we send simplified JSON data for auto-onboarding
        if (!initialData) {
            const data: any = {
                name: formData.name,
                email: formData.email,
                phone: formData.phone
            };
            await onSubmit(data);
            return;
        }

        // If it's an update, we use FormData for handling existing photo/profile updates
        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                data.append(key, value.toString());
            }
        });
        if (imageFile) {
            data.append('photo', imageFile);
        }
        await onSubmit(data);
    };

    const isEditing = !!initialData;

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {!isEditing && (
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl mb-6">
                    <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-1">Quick Onboarding Mode</p>
                    <p className="text-xs text-blue-500/80 leading-relaxed">
                        Enter the instructor's basic details. We'll automatically create their login account and catalog profile, and send them a professional welcome email with their temporary password.
                    </p>
                </div>
            )}

            {isEditing && (
                <div className="flex flex-col items-center gap-4 mb-6">
                    <div className="relative w-32 h-32 rounded-full overflow-hidden bg-slate-100 border-2 border-slate-200 shadow-sm">
                        {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs font-bold uppercase tracking-widest text-center px-4">
                                No Photo
                            </div>
                        )}
                    </div>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-black file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer"
                    />
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Full Name</label>
                    <input
                        required
                        type="text"
                        name="name"
                        value={formData.name || ''}
                        onChange={handleChange}
                        placeholder="e.g. Dr. Jane Smith"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    />
                </div>
                <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Email Address</label>
                    <input
                        required
                        type="email"
                        name="email"
                        value={formData.email || ''}
                        onChange={handleChange}
                        placeholder="jane@college.edu"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none disabled:opacity-50"
                        disabled={isEditing}
                    />
                </div>
                <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Phone Number</label>
                    <input
                        type="text"
                        name="phone"
                        value={formData.phone || ''}
                        onChange={handleChange}
                        placeholder="+880..."
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    />
                </div>
                <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Designation</label>
                    <select
                        required
                        name="designation"
                        value={formData.designation || 'Instructor'}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    >
                        <option value="Instructor">Instructor</option>
                        <option value="Lead instructor">Lead instructor</option>
                        <option value="Corporate Coach">Corporate Coach</option>
                        <option value="Teaching Assistant">Teaching Assistant</option>
                        <option value="Lead Instructor & Corporate Coach">Lead Instructor & Corporate Coach</option>
                    </select>
                </div>
            </div>

            {isEditing && (
                <>
                    <div>
                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">About (Short Summary)</label>
                        <textarea
                            rows={2}
                            name="about"
                            value={formData.about || ''}
                            onChange={handleChange}
                            placeholder="A short tagline for the profile..."
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none resize-none"
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Bio (Detailed)</label>
                        <textarea
                            rows={4}
                            name="bio"
                            value={formData.bio || ''}
                            onChange={handleChange}
                            placeholder="Full professional background and expertise..."
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">LinkedIn URL</label>
                            <input
                                type="url"
                                name="linkedin_url"
                                value={formData.linkedin_url || ''}
                                onChange={handleChange}
                                placeholder="https://linkedin.com/in/..."
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Status</label>
                            <select
                                name="status"
                                value={formData.status || 'Active'}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="On Leave">On Leave</option>
                            </select>
                        </div>
                    </div>
                </>
            )}

            <div className="pt-6 border-t border-slate-100 flex justify-end gap-3 font-black uppercase tracking-widest text-[10px]">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-8 py-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                    {isLoading ? 'Processing...' : isEditing ? 'Update Profile' : 'Onboard Instructor'}
                </button>
            </div>
        </form>
    );
};
