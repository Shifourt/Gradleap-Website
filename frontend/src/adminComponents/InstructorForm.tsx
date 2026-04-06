import React from 'react';
import { Instructor } from '../utils/adminTypes';
import { useAdminForm } from '../hooks/useAdminForm';

interface InstructorFormProps {
    initialData?: Instructor;
    onSubmit: (data: FormData) => Promise<void>;
    isLoading?: boolean;
}

export const InstructorForm = ({ initialData, onSubmit, isLoading }: InstructorFormProps) => {
    const {
        formData,
        previews,
        handleChange,
        handleFileChange,
        getFormData,
        isEditing
    } = useAdminForm<any>({
        initialData: {
            name: initialData?.name || '',
            email: initialData?.email || '',
            phone: initialData?.phone || '',
            designation: initialData?.designation || 'Instructor',
            about: initialData?.about || '',
            bio: initialData?.bio || '',
            linkedin_url: initialData?.linkedin_url || '',
            status: initialData?.status || 'Active',
            photo: initialData?.photo || '',
            id: initialData?.id
        }
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // If it's a new instructor, we send simplified JSON data for auto-onboarding 
        // (as per previous logic). Backend expects JSON for new creation.
        if (!isEditing) {
            const data: any = {
                name: formData.name,
                email: formData.email,
                phone: formData.phone
            };
            // Note: onSubmit in this context might need FormData or JSON depending on the API.
            // Following previous InstructorForm logic, we'll cast to any for direct submission.
            await onSubmit(data); 
            return;
        }

        // For updates, we use our new standardized FormData helper
        await onSubmit(getFormData());
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {!isEditing && (
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl mb-6 shadow-sm">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Quick Onboarding Mode</p>
                    <p className="text-xs text-blue-500 font-medium leading-relaxed">
                        Enter basic details. We'll automatically create their login account and catalog profile, and send a welcome email.
                    </p>
                </div>
            )}

            {isEditing && (
                <div className="flex flex-col items-center gap-4 mb-6">
                    <div className="relative w-32 h-32 rounded-full overflow-hidden bg-slate-100 border-4 border-white shadow-xl group">
                        {previews.photo ? (
                            <img src={previews.photo} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-300 text-[10px] font-black uppercase text-center px-4">
                                No Photo
                            </div>
                        )}
                        <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
                             <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'photo')} className="hidden" />
                             <span className="text-[10px] font-black text-white uppercase tracking-widest">Update</span>
                        </label>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                    <input required name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Dr. Jane Smith" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} disabled={isEditing} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all disabled:opacity-50" />
                </div>
                <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                    <input name="phone" value={formData.phone} onChange={handleChange} placeholder="+880..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Designation</label>
                    <select required name="designation" value={formData.designation} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all font-bold cursor-pointer">
                        <option value="Instructor">Instructor</option>
                        <option value="Lead instructor">Lead instructor</option>
                        <option value="Corporate Coach">Corporate Coach</option>
                        <option value="Teaching Assistant">Teaching Assistant</option>
                        <option value="Lead Instructor & Corporate Coach">Lead Instructor & Corporate Coach</option>
                    </select>
                </div>
            </div>

            {isEditing && (
                <div className="animate-in fade-in slide-in-from-top-4 duration-500 space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">About (Short Summary)</label>
                        <textarea rows={2} name="about" value={formData.about} onChange={handleChange} placeholder="A short tagline for the profile..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all resize-none" />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Bio (Detailed)</label>
                        <textarea rows={4} name="bio" value={formData.bio} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">LinkedIn URL</label>
                            <input type="url" name="linkedin_url" value={formData.linkedin_url} onChange={handleChange} placeholder="https://linkedin.com/in/..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Status</label>
                            <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all font-bold cursor-pointer">
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="On Leave">On Leave</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}

            <div className="pt-6 border-t border-slate-100 flex justify-end">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-10 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-500/10 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                    {isLoading ? 'Processing...' : isEditing ? 'Update Profile' : 'Onboard Instructor'}
                </button>
            </div>
        </form>
    );
};
