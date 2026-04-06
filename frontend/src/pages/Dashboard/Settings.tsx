import React from 'react';
import { useAuth } from '../../context/AuthContext';
import ProfileHeader from '../../components/profile/ProfileHeader';
import ProfileSidebar from '../../components/profile/ProfileSidebar';
import { getMediaUrl } from '../../utils/mediaUrl';
import { lazy, Suspense } from 'react';

const EditProfileModal = lazy(() => import('../../components/profile/EditProfileModal'));

const Settings: React.FC = () => {
  const { user, updateProfile } = useAuth();

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <div className="mb-12">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Account Settings</h1>
        <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-1">Manage your profile, security, and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT: Mini Sidebar */}
        <div className="lg:col-span-4">
          <ProfileSidebar user={user} />
        </div>

        {/* RIGHT: Main Settings Area */}
        <div className="lg:col-span-8">
           <Suspense fallback={
             <div className="w-full h-[600px] bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 flex items-center justify-center animate-pulse">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Loading Settings...</p>
             </div>
           }>
              <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden min-h-[600px]">
                 {/* Re-using EditProfileModal inner form logic or embedding the modal as a page component */}
                 {/* Since EditProfileModal is designed as a modal, I will create a refined inline version or 
                     just leverage the component as an "Inline Settings Editor" */}
                 <div className="p-0">
                    <EditProfileModal 
                        user={user} 
                        closeModal={() => {}} // No closing on settings page
                        updateProfile={updateProfile} 
                        getMediaUrl={getMediaUrl}
                        isInline={true} // We'll add this prop to hide the modal overlay/header
                    />
                 </div>
              </div>
           </Suspense>
        </div>
      </div>
    </div>
  );
};

export default Settings;
