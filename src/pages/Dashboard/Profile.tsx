import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  User, Mail, Book, Award, Clock, Phone, MapPin, Briefcase, 
  Camera, X, Facebook, Globe, Save 
} from 'lucide-react';
import { MOCK_COURSES } from '@/src/utils/constants';

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  
  // Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Stats Logic
  const enrolledCourses = MOCK_COURSES.filter(course => course.enrolled);
  const liveCourses = enrolledCourses.filter(course => course.isLive);
  const recordedCourses = enrolledCourses.filter(course => !course.isLive);

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      
      {/* ================= HEADER SECTION ================= */}
      <div className="relative mb-24">
        {/* Cover Photo */}
        <div className="h-64 w-full bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm relative group">
           {user?.cover_photo ? (
              <img src={user.cover_photo} alt="Cover" className="w-full h-full object-cover" />
           ) : (
              <div className="w-full h-full bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
           )}
           {/* Edit Cover Button (Triggers Modal) */}
           <button 
             onClick={() => setIsEditModalOpen(true)}
             className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white px-4 py-2 rounded-lg text-sm font-medium backdrop-blur-md transition-all flex items-center gap-2 opacity-0 group-hover:opacity-100"
           >
             <Camera className="w-4 h-4" /> Edit Cover
           </button>
        </div>
        
        {/* Avatar Section */}
        <div className="absolute -bottom-16 left-8 md:left-12 flex items-end">
          <div className="relative group">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-[6px] border-white dark:border-slate-900 bg-white dark:bg-slate-800 shadow-xl overflow-hidden flex items-center justify-center">
              {user?.photo ? (
                <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <div className="text-4xl md:text-5xl font-bold text-slate-300 select-none">
                  {user?.name?.[0] || 'U'}
                </div>
              )}
            </div>
            {/* Edit Avatar Button */}
            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="absolute bottom-2 right-2 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-transform hover:scale-110 border-2 border-white dark:border-slate-900"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          <div className="mb-4 ml-6 hidden md:block">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{user?.name}</h1>
            <p className="text-slate-500 font-medium">@{user?.username || 'username'}</p>
          </div>
        </div>

        {/* Action Buttons (Desktop) */}
        <div className="absolute -bottom-12 right-0 hidden md:flex gap-3">
          <button 
            onClick={() => setIsEditModalOpen(true)}
            className="btn-primary px-6 py-2.5 shadow-lg shadow-blue-500/20 flex items-center gap-2"
          >
            <Briefcase className="w-4 h-4" /> Edit Profile
          </button>
        </div>
      </div>

      {/* Mobile Title (Visible only on small screens) */}
      <div className="md:hidden mt-20 mb-8 text-center">
         <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{user?.name}</h1>
         <p className="text-slate-500">@{user?.username}</p>
         <button 
            onClick={() => setIsEditModalOpen(true)}
            className="btn-primary w-full mt-4 py-2.5"
          >
            Edit Profile
          </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ================= LEFT COLUMN: INFO ================= */}
        <div className="col-span-1 space-y-6">
          
          {/* About Card */}
          <div className="card p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-slate-200 border-b pb-2 border-slate-100 dark:border-slate-700">About</h3>
            
            <div className="space-y-4">
              {user?.bio && (
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {user.bio}
                </p>
              )}
              
              <div className="space-y-3 pt-2">
                <InfoRow icon={Briefcase} label="Occupation" value={user?.occupation} />
                <InfoRow icon={MapPin} label="Location" value={user?.address} />
                <InfoRow icon={Mail} label="Email" value={user?.email} />
                <InfoRow icon={Phone} label="Phone" value={user?.username} />
                {user?.fb && (
                  <a href={user.fb} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-blue-600 hover:underline">
                    <Facebook className="w-4 h-4" /> <span className="text-sm font-medium">Facebook Profile</span>
                  </a>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* ================= RIGHT COLUMN: STATS & COURSES ================= */}
        <div className="col-span-1 lg:col-span-2 space-y-6">
          
          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <StatCard 
              icon={Book} 
              value={enrolledCourses.length} 
              label="Enrolled" 
              color="text-blue-500" 
              bg="bg-blue-50 dark:bg-blue-900/20" 
            />
            <StatCard 
              icon={Clock} 
              value={`${liveCourses.length * 2}h`} 
              label="Watch Time" 
              color="text-orange-500" 
              bg="bg-orange-50 dark:bg-orange-900/20" 
            />
            <StatCard 
              icon={Award} 
              value={recordedCourses.length} 
              label="Certificates" 
              color="text-emerald-500" 
              bg="bg-emerald-50 dark:bg-emerald-900/20" 
            />
          </div>

          {/* Course Progress */}
          <div className="card shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 dark:text-slate-200">Course Progress</h3>
              <span className="text-xs font-medium px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                {enrolledCourses.length} Active
              </span>
            </div>
            
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {enrolledCourses.length > 0 ? enrolledCourses.map(course => (
                <div key={course.id} className="p-5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition-colors">
                      {course.title}
                    </span>
                    <span className="text-xs font-bold text-slate-400">65%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full transition-all duration-500" style={{width: '65%'}} />
                  </div>
                </div>
              )) : (
                <div className="p-8 text-center text-slate-500">
                  No courses enrolled yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ================= EDIT MODAL ================= */}
      {isEditModalOpen && (
        <EditProfileModal 
          user={user} 
          closeModal={() => setIsEditModalOpen(false)} 
          updateProfile={updateProfile}
        />
      )}

    </div>
  );
};

// ================= HELPER COMPONENTS =================

const InfoRow = ({ icon: Icon, label, value }: any) => {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 text-slate-600 dark:text-slate-400 group">
      <Icon className="w-4 h-4 mt-1 text-slate-400 group-hover:text-blue-500 transition-colors" />
      <div>
        <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{label}</p>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{value}</p>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, value, label, color, bg }: any) => (
  <div className={`card p-4 flex flex-col items-center justify-center text-center hover:scale-105 transition-transform duration-200 border border-slate-100 dark:border-slate-800`}>
    <div className={`w-10 h-10 rounded-full ${bg} ${color} flex items-center justify-center mb-2`}>
      <Icon className="w-5 h-5" />
    </div>
    <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</span>
    <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">{label}</span>
  </div>
);

// ================= EDIT MODAL COMPONENT =================

const EditProfileModal = ({ user, closeModal, updateProfile }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: user?.name || '',
    occupation: user?.occupation || '',
    address: user?.address || '',
    bio: user?.bio || '',
    fb: user?.fb || '',
    phone: user?.username || '' // Assuming username acts as phone based on previous code
  });

  // Image Preview State
  const [previews, setPreviews] = useState({
    photo: user?.photo || null,
    cover_photo: user?.cover_photo || null
  });

  // Handle File Change & Preview
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create local preview URL
      const objectUrl = URL.createObjectURL(file);
      setPreviews(prev => ({ ...prev, [field]: objectUrl }));
      
      // TODO: Handle actual file object storage here if needed for FormData
      // setFileState(prev => ({ ...prev, [field]: file }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Simulate API call
      await updateProfile(formData); 
      // If you are sending files, you'd construct a FormData object here
      closeModal();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Edit Profile</h2>
          <button onClick={closeModal} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Images Section */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Profile Images</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Profile Photo Input */}
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer relative">
                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileChange(e, 'photo')} accept="image/*" />
                <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-200">
                  {previews.photo ? <img src={previews.photo} className="w-full h-full object-cover" /> : <User className="w-full h-full p-4 text-slate-400" />}
                </div>
                <span className="text-xs font-semibold text-blue-600">Change Avatar</span>
              </div>

              {/* Cover Photo Input */}
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer relative">
                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileChange(e, 'cover_photo')} accept="image/*" />
                <div className="w-full h-16 rounded-lg overflow-hidden bg-slate-200">
                   {previews.cover_photo && <img src={previews.cover_photo} className="w-full h-full object-cover" />}
                </div>
                <span className="text-xs font-semibold text-blue-600">Change Cover</span>
              </div>
            </div>
          </div>

          {/* Personal Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Occupation</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={formData.occupation} 
                  onChange={e => setFormData({...formData, occupation: e.target.value})}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Software Engineer"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={formData.phone} 
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="+880 1XXX..."
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Facebook URL</label>
              <div className="relative">
                <Facebook className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input 
                  type="url" 
                  value={formData.fb} 
                  onChange={e => setFormData({...formData, fb: e.target.value})}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="https://facebook.com/..."
                />
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Address</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                value={formData.address} 
                onChange={e => setFormData({...formData, address: e.target.value})}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="City, Country"
              />
            </div>
          </div>

          {/* Bio Field (Big Edit Field) */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Bio</label>
            <textarea 
              value={formData.bio} 
              onChange={e => setFormData({...formData, bio: e.target.value})}
              className="w-full p-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all min-h-[120px]"
              placeholder="Tell us about yourself..."
            />
            <p className="text-xs text-right text-slate-400">Max 500 characters</p>
          </div>

        </form>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-white dark:bg-slate-900 px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
          <button 
            type="button" 
            onClick={closeModal}
            className="px-5 py-2.5 rounded-lg text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isLoading}
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg shadow-blue-500/30 flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transition-transform active:scale-95"
          >
            {isLoading ? 'Saving...' : <><Save className="w-4 h-4" /> Save Changes</>}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;