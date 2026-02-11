import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useEnrolledCourses } from '@/src/hooks/useEnrolledCourses'; // ✅ Use the real hook
import { 
  Mail, Book, Award, Clock, Phone, MapPin, Briefcase, 
  Camera, X, Save, Loader2 
} from 'lucide-react';

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // ✅ REAL DATA: Fetch enrolled courses directly from the API
  const { loading, recordedCourses, liveCourses } = useEnrolledCourses(user);

  // Calculate real stats
  const liveCount = liveCourses.length;
  const recordedCount = recordedCourses.length;
  const totalEnrolled = liveCount + recordedCount;

  // Combine lists for the "Recent Progress" view
  const allEnrolledItems = [...liveCourses, ...recordedCourses];

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      {/* ================= HEADER SECTION ================= */}
      <div className="relative mb-24">
        {/* Cover Photo */}
        <div className="h-64 w-full bg-slate-200 dark:bg-slate-800 rounded-[2rem] overflow-hidden shadow-sm relative group">
           {user?.cover_photo ? (
              <img src={user.cover_photo} alt="Cover" className="w-full h-full object-cover" />
           ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/20 via-purple-500/10 to-blue-500/20" />
           )}
           <button 
             onClick={() => setIsEditModalOpen(true)}
             className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white px-4 py-2 rounded-xl text-xs font-black uppercase backdrop-blur-md transition-all flex items-center gap-2 opacity-0 group-hover:opacity-100"
           >
             <Camera className="w-4 h-4" /> Change Cover
           </button>
        </div>
        
        {/* Profile Picture Area */}
        <div className="absolute -bottom-16 left-8 md:left-12 flex items-end">
          <div className="relative group">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-[6px] border-white dark:border-slate-950 bg-slate-100 dark:bg-slate-800 shadow-2xl overflow-hidden flex items-center justify-center">
              {user?.photo ? (
                <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <div className="text-4xl md:text-5xl font-black text-slate-300 uppercase">
                  {user?.name?.[0] || 'U'}
                </div>
              )}
            </div>
            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="absolute bottom-2 right-2 p-2.5 bg-primary hover:bg-slate-900 text-white rounded-full shadow-lg transition-all border-4 border-white dark:border-slate-950"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          <div className="mb-4 ml-6 hidden md:block">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{user?.name}</h1>
            <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">@{user?.username}</p>
          </div>
        </div>

        <div className="absolute -bottom-12 right-0 hidden md:flex gap-3">
          <button 
            onClick={() => setIsEditModalOpen(true)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
          >
            <Briefcase className="w-4 h-4 text-primary" /> Edit Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Bio & Info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800">
            <h3 className="font-black text-xs uppercase tracking-[0.2em] mb-6 text-primary">Student Bio</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium mb-8">
              {user?.bio || "No bio added yet. Tell the community about your learning goals!"}
            </p>
            <div className="space-y-4">
              <InfoRow icon={Briefcase} label="Occupation" value={user?.occupation} />
              <InfoRow icon={MapPin} label="Location" value={user?.address} />
              <InfoRow icon={Mail} label="Email" value={user?.email} />
              <InfoRow icon={Phone} label="Contact" value={user?.username} />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Stats & Progress */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <StatCard icon={Book} value={totalEnrolled} label="Enrolled" color="text-blue-500" bg="bg-blue-50 dark:bg-blue-500/10" />
            <StatCard icon={Clock} value={liveCount} label="Live Class" color="text-rose-500" bg="bg-rose-50 dark:bg-rose-500/10" />
            <StatCard icon={Award} value={recordedCount} label="Recorded" color="text-emerald-500" bg="bg-emerald-50 dark:bg-emerald-500/10" />
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
              <h3 className="font-black text-xs uppercase tracking-widest dark:text-white">Recent Learning Progress</h3>
            </div>
            
            <div className="divide-y divide-slate-50 dark:divide-slate-800">
              {loading ? (
                <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>
              ) : allEnrolledItems.length > 0 ? (
                allEnrolledItems.map((course: any) => (
                  <div key={`${course.id}-${course.slug}`} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-all">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold text-sm text-slate-700 dark:text-slate-200">{course.title}</span>
                      <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded">65%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      {/* Placeholder progress - in a real app, you'd fetch per-user progress here */}
                      <div className="bg-primary h-full rounded-full" style={{width: '65%'}} />
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-slate-500 text-xs font-bold uppercase tracking-widest">
                  No active courses found.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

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

// --- HELPER COMPONENTS ---

const InfoRow = ({ icon: Icon, label, value }: any) => (
  <div className="flex items-start gap-4 group">
    <div className="mt-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-primary transition-colors">
      <Icon size={14} />
    </div>
    <div>
      <p className="text-[9px] text-slate-400 uppercase tracking-widest font-black mb-0.5">{label}</p>
      <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{value || 'Not Provided'}</p>
    </div>
  </div>
);

const StatCard = ({ icon: Icon, value, label, color, bg }: any) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] flex flex-col items-center justify-center border border-slate-100 dark:border-slate-800 shadow-sm">
    <div className={`w-12 h-12 rounded-2xl ${bg} ${color} flex items-center justify-center mb-3`}>
      <Icon size={20} />
    </div>
    <span className="text-2xl font-black dark:text-white tracking-tighter">{value}</span>
    <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">{label}</span>
  </div>
);

// --- EDIT MODAL ---

const EditProfileModal = ({ user, closeModal, updateProfile }: any) => {
  const [isLoading, setIsLoading] = useState(false);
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
    photo: user?.photo || null,
    cover_photo: user?.cover_photo || null
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'photo' | 'cover_photo') => {
    const file = e.target.files?.[0];
    if (file) {
      setFiles(prev => ({ ...prev, [field]: file }));
      setPreviews(prev => ({ ...prev, [field]: URL.createObjectURL(file) }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Create FormData for the API multipart request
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
      alert("Failed to update profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-8 py-6 border-b dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] dark:text-white">Edit Your Profile</h2>
          <button onClick={closeModal} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-all">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 overflow-y-auto space-y-6">
          <div className="grid grid-cols-2 gap-4">
             {/* Profile Photo Input */}
             <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Profile Photo</label>
                <div className="h-32 rounded-3xl bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 relative flex items-center justify-center overflow-hidden group hover:border-primary transition-colors">
                   {previews.photo ? <img src={previews.photo} className="w-full h-full object-cover" alt="Preview" /> : <Camera className="text-slate-300" />}
                   <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileChange(e, 'photo')} accept="image/*" />
                </div>
             </div>
             {/* Cover Photo Input */}
             <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Cover Photo</label>
                <div className="h-32 rounded-3xl bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 relative flex items-center justify-center overflow-hidden group hover:border-primary transition-colors">
                   {previews.cover_photo ? <img src={previews.cover_photo} className="w-full h-full object-cover" alt="Preview" /> : <Camera className="text-slate-300" />}
                   <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileChange(e, 'cover_photo')} accept="image/*" />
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

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full py-5 bg-primary text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl shadow-primary/20 hover:bg-slate-900 transition-all flex items-center justify-center gap-3"
          >
            {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
            {isLoading ? 'Syncing...' : 'Save Profile Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

const InputField = ({ label, value, onChange }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">{label}</label>
    <input 
      type="text" 
      value={value} 
      onChange={e => onChange(e.target.value)}
      className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary dark:text-white text-sm font-bold"
    />
  </div>
);

export default Profile;