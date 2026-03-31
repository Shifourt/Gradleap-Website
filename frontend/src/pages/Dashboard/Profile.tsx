import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useEnrolledCourses } from '@/src/hooks/useEnrolledCourses';

// Modular Components
import ProfileHeader from '../../components/profile/ProfileHeader';
import ProfileSidebar from '../../components/profile/ProfileSidebar';
import LearningProgress from '../../components/profile/LearningProgress';
import { getMediaUrl } from '../../utils/mediaUrl';
import { lazy, Suspense } from 'react';

// ⚡️ PERFORMANCE: Lazy Load Edit Modal to isolate react-easy-crop from student bundle
const EditProfileModal = lazy(() => import('../../components/profile/EditProfileModal'));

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
        <Suspense fallback={<div className="fixed inset-0 z-50 bg-slate-950/20 backdrop-blur-sm flex items-center justify-center animate-pulse">Loading Profile Editor...</div>}>
          <EditProfileModal
            user={user}
            closeModal={() => setIsEditModalOpen(false)}
            updateProfile={updateProfile}
            getMediaUrl={getMediaUrl}
          />
        </Suspense>
      )}
    </div>
  );
};

export default Profile;