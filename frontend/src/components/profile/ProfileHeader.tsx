import { Camera, Briefcase } from 'lucide-react';
import { UserAvatar } from '../common/UserAvatar';
import { getMediaUrl } from '../../utils/mediaUrl';

interface ProfileHeaderProps {
  user: any;
  setIsEditModalOpen: (open: boolean) => void;
  getMediaUrl: (path: string | undefined) => string | null;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ user, setIsEditModalOpen, getMediaUrl }) => {
  return (
    <div className="relative mb-24">
      {/* Cover Photo */}
      <div className="h-64 w-full bg-slate-200 dark:bg-slate-800 rounded-[2rem] overflow-hidden shadow-sm relative group">
        {user?.cover_photo ? (
          <img src={getMediaUrl(user.cover_photo) || ''} alt="Cover" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-600 via-primary to-purple-600 animate-gradient-xy">
             <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />
             <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <div className="w-96 h-96 bg-white rounded-full blur-[100px] animate-pulse" />
             </div>
          </div>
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
          <UserAvatar
            user={user}
            size="xl"
            className="w-32 h-32 md:w-40 md:h-40 border-[6px] border-white dark:border-slate-950 shadow-2xl"
          />
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="absolute bottom-2 right-2 p-2.5 bg-primary hover:bg-slate-900 text-white rounded-full shadow-lg transition-all border-4 border-white dark:border-slate-950"
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>

        <div className="mb-4 ml-6 hidden md:block">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{user?.name}</h1>
          {user?.username && (
            <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">@{user.username}</p>
          )}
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
  );
};

export default ProfileHeader;