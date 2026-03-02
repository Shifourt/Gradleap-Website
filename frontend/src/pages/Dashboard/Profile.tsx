import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useEnrolledCourses } from '@/src/hooks/useEnrolledCourses'; 

// Modular Components
import ProfileHeader from '../../components/profile/ProfileHeader';
import ProfileSidebar from '../../components/profile/ProfileSidebar';
import LearningProgress from '../../components/profile/LearningProgress';
import EditProfileModal from '../../components/profile/EditProfileModal';

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // Fetch real enrollment data
  const { loading, recordedCourses, liveCourses } = useEnrolledCourses(user);

  useEffect(() => {
    console.log("🛠️ [Profile] Current User Data:", user);
  }, [user]);

  // Derived Stats
  const liveCount = liveCourses.length;
  const recordedCount = recordedCourses.length;
  const totalEnrolled = liveCount + recordedCount;
  const allEnrolledItems = [...liveCourses, ...recordedCourses];

  const getMediaUrl = (path: string | undefined) => {
    if (!path) return null;
    if (path.startsWith('http') || path.startsWith('blob:')) return path;
    const API_BASE = import.meta.env.VITE_API_URL?.replace('/api', '') || '';
    return `${API_BASE}${path}`;
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      
      <ProfileHeader 
        user={user} 
        setIsEditModalOpen={setIsEditModalOpen} 
        getMediaUrl={getMediaUrl} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT: Sidebar Information */}
        <div className="lg:col-span-4">
          <ProfileSidebar user={user} />
        </div>

        {/* RIGHT: Stats & Progress */}
        <div className="lg:col-span-8">
          <LearningProgress 
            loading={loading}
            totalEnrolled={totalEnrolled}
            liveCount={liveCount}
            recordedCount={recordedCount}
            allEnrolledItems={allEnrolledItems}
          />
        </div>
      </div>

      {isEditModalOpen && (
        <EditProfileModal 
          user={user} 
          closeModal={() => setIsEditModalOpen(false)} 
          updateProfile={updateProfile} 
          getMediaUrl={getMediaUrl}
        />
      )}
    </div>
  );
};

export default Profile;