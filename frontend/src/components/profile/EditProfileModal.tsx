import React, { useState } from 'react';
import { X, Save, Loader2, Camera, Crop, ShieldCheck } from 'lucide-react';
import { InputField } from './ProfileUI';
import ImageCropper from './ImageCropper'; 
import ChangePasswordModal from './ChangePasswordModal';

interface EditProfileModalProps {
  user: any;
  closeModal: () => void;
  updateProfile: (data: any) => Promise<void>;
  getMediaUrl: (path: string | undefined) => string | null;
  isInline?: boolean; // 👈 Add this
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({ 
  user, closeModal, updateProfile, getMediaUrl, isInline = false 
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [cropSource, setCropSource] = useState<{ url: string; field: 'photo' | 'cover_photo'; aspect: number } | null>(null);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    occupation: user?.occupation || '',
    address: user?.address || '',
    bio: user?.bio || '',
  });

  const [files, setFiles] = useState<{ photo: File | null, cover_photo: File | null }>({
    photo: null,
    cover_photo: null
  });

  const [previews, setPreviews] = useState({
    photo: getMediaUrl(user?.photo) || null,
    cover_photo: getMediaUrl(user?.cover_photo) || null
  });

  // This handles the initial file selection from your computer
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, field: 'photo' | 'cover_photo') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setCropSource({ 
            url: reader.result as string, 
            field, 
            aspect: field === 'photo' ? 1 : 2.5 
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // This is a manual trigger for re-cropping an image that is already loaded
  const triggerManualCrop = (field: 'photo' | 'cover_photo') => {
    const currentPreview = previews[field];
    if (currentPreview) {
      setCropSource({
        url: currentPreview,
        field,
        aspect: field === 'photo' ? 1 : 2.5
      });
    }
  };

  const onCropFinished = (croppedFile: File, previewUrl: string) => {
    if (cropSource) {
      setFiles(prev => ({ ...prev, [cropSource.field]: croppedFile }));
      setPreviews(prev => ({ ...prev, [cropSource.field]: previewUrl }));
      setCropSource(null); 
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const data = new FormData();
    data.append('name', formData.name);
    data.append('occupation', formData.occupation);
    data.append('address', formData.address);
    data.append('bio', formData.bio);
    if (files.photo) data.append('photo', files.photo);
    if (files.cover_photo) data.append('cover_photo', files.cover_photo);

    try {
      await updateProfile(data);
      closeModal();
    } catch (error) {
      console.error("Profile update failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className={isInline ? "w-full" : "fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"}>
        <div className={
           isInline 
           ? "bg-white dark:bg-slate-900 w-full rounded-[2.5rem] overflow-hidden flex flex-col pt-4" 
           : "bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        }>
          
          {!isInline && (
            <div className="px-8 py-6 border-b dark:border-slate-800 flex justify-between items-center">
              <h2 className="text-sm font-black uppercase tracking-[0.2em] dark:text-white">Edit Your Profile</h2>
              <button onClick={closeModal} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-all">
                <X size={20} className="text-slate-500" />
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-8 overflow-y-auto space-y-6">
            <div className="grid grid-cols-2 gap-4">
               {/* --- Profile Photo Section --- */}
               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Profile Photo</label>
                  <div className="group relative h-40 rounded-3xl bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden hover:border-primary transition-all">
                     {previews.photo ? (
                        <>
                          <img src={previews.photo} className="w-full h-full object-cover" alt="Preview" />
                          {/* Hover Overlay for Cropping */}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button type="button" onClick={() => triggerManualCrop('photo')} className="p-3 bg-white text-slate-900 rounded-full hover:scale-110 transition-transform">
                              <Crop size={18} />
                            </button>
                            <label className="p-3 bg-primary text-white rounded-full hover:scale-110 transition-transform cursor-pointer">
                              <Camera size={18} />
                              <input type="file" className="sr-only" onChange={(e) => handleFileSelect(e, 'photo')} accept="image/*" />
                            </label>
                          </div>
                        </>
                     ) : (
                        <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                          <Camera className="text-slate-300 mb-2" size={32} />
                          <span className="text-[9px] font-black uppercase text-slate-400">Upload Photo</span>
                          <input type="file" className="sr-only" onChange={(e) => handleFileSelect(e, 'photo')} accept="image/*" />
                        </label>
                     )}
                  </div>
               </div>

               {/* --- Cover Photo Section --- */}
               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Cover Photo</label>
                  <div className="group relative h-40 rounded-3xl bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden hover:border-primary transition-all">
                     {previews.cover_photo ? (
                        <>
                          <img src={previews.cover_photo} className="w-full h-full object-cover" alt="Preview" />
                          {/* Hover Overlay for Cropping */}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button type="button" onClick={() => triggerManualCrop('cover_photo')} className="p-3 bg-white text-slate-900 rounded-full hover:scale-110 transition-transform">
                              <Crop size={18} />
                            </button>
                            <label className="p-3 bg-primary text-white rounded-full hover:scale-110 transition-transform cursor-pointer">
                              <Camera size={18} />
                              <input type="file" className="sr-only" onChange={(e) => handleFileSelect(e, 'cover_photo')} accept="image/*" />
                            </label>
                          </div>
                        </>
                     ) : (
                        <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                          <Camera className="text-slate-300 mb-2" size={32} />
                          <span className="text-[9px] font-black uppercase text-slate-400">Upload Cover</span>
                          <input type="file" className="sr-only" onChange={(e) => handleFileSelect(e, 'cover_photo')} accept="image/*" />
                        </label>
                     )}
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label="Full Name" value={formData.name} onChange={(v: any) => setFormData({...formData, name: v})} />
              <InputField label="Occupation" value={formData.occupation} onChange={(v: any) => setFormData({...formData, occupation: v})} />
            </div>
            <InputField label="Address" value={formData.address} onChange={(v: any) => setFormData({...formData, address: v})} />
            
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Bio</label>
              <textarea 
                value={formData.bio} 
                onChange={e => setFormData({...formData, bio: e.target.value})}
                className="w-full p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary dark:text-white text-sm min-h-[100px] font-bold"
              />
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <button 
                type="button"
                onClick={() => setIsPasswordModalOpen(true)}
                className="w-full p-4 rounded-2xl bg-rose-50 dark:bg-rose-900/20 text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-900/30 flex items-center justify-center gap-3 transition-all group"
              >
                <ShieldCheck size={16} className="group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-black uppercase tracking-widest">Change Password</span>
              </button>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-5 bg-primary text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl hover:bg-slate-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
              {isLoading ? 'Syncing...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>
      </div>

      {isPasswordModalOpen && (
        <ChangePasswordModal closeModal={() => setIsPasswordModalOpen(false)} />
      )}

      {/* The Cropper UI will slide over everything when an image is picked */}
      {cropSource && (
        <ImageCropper 
          image={cropSource.url} 
          aspect={cropSource.aspect} 
          onCancel={() => setCropSource(null)} 
          onCropComplete={onCropFinished} 
        />
      )}
    </>
  );
};

export default EditProfileModal;