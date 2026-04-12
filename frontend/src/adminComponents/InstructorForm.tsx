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
            order: initialData?.order || 0,
            courses: initialData?.courses || 0,
            rating: initialData?.rating || 0,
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
        <form onSubmit={handleSubmit} className="space-y-4">
            {!isEditing && (
                <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-xl mb-4">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-0.5">Quick Onboarding Mode</p>
                    <p className="text-[11px] text-blue-500 font-bold leading-relaxed">
                        Enter basic details. We'll automatically create their login account and catalog profile.
                    </p>
                </div>
            )}

            {isEditing && (
                <div className="flex flex-col items-center gap-3 mb-4">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden bg-slate-50 border-2 border-slate-100 shadow-sm group">
                        {previews.photo ? (
                            <img src={previews.photo} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-300 text-[9px] font-black uppercase text-center px-4">
                                No Photo
                            </div>
                        )}
                        <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
                             <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'photo')} className="hidden" />
                             <span className="text-[9px] font-black text-white uppercase tracking-widest">Update</span>
                        </label>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                    <input required name="name" value={formData.name} onChange={handleChange} placeholder="Dr. Jane Smith" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Display Order</label>
                    <input type="number" name="order" value={formData.order} onChange={handleChange} placeholder="0" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} disabled={isEditing} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all disabled:opacity-50" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                    <input name="phone" value={formData.phone} onChange={handleChange} placeholder="+880..." className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Designation</label>
                    <select required name="designation" value={formData.designation} onChange={handleChange} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all cursor-pointer">
                        <option value="Instructor">Instructor</option>
                        <option value="Lead instructor">Lead instructor</option>
                        <option value="Corporate Coach">Corporate Coach</option>
                        <option value="Teaching Assistant">Teaching Assistant</option>
                        <option value="Lead Instructor & Corporate Coach">Lead Instructor & Corporate Coach</option>
                    </select>
                </div>
            </div>

            {isEditing && (
                <div className="space-y-3">
                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">About (Headline)</label>
                        <textarea rows={1} name="about" value={formData.about} onChange={handleChange} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all resize-none" />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Bio (Full Profile)</label>
                        <textarea rows={3} name="bio" value={formData.bio} onChange={handleChange} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">LinkedIn URL</label>
                            <input type="url" name="linkedin_url" value={formData.linkedin_url} onChange={handleChange} placeholder="https://linkedin.com/in/..." className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Status</label>
                            <select name="status" value={formData.status} onChange={handleChange} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all cursor-pointer">
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="On Leave">On Leave</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}

            <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/10 transition-all disabled:opacity-50"
                >
                    {isLoading ? 'Processing...' : isEditing ? 'Update Instructor' : 'Onboard Instructor'}
                </button>
            </div>
        </form>
    );
};
