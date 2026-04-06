import { Camera, Briefcase } from 'lucide-react';
import { UserAvatar } from '../common/UserAvatar';
import { getMediaUrl } from '../../utils/mediaUrl';

interface ProfileHeaderProps {
  user: any;
  getMediaUrl: (path: string | undefined) => string | null;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ user, getMediaUrl }) => {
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
      </div>

      {/* Profile Picture Area */}
      <div className="absolute -bottom-16 left-8 md:left-12 flex items-end">
        <div className="relative group">
          <UserAvatar
            user={user}
            size="xl"
            className="w-32 h-32 md:w-40 md:h-40 border-[6px] border-white dark:border-slate-950 shadow-2xl"
          />
        </div>

        <div className="mb-4 ml-6 hidden md:block">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{user?.name}</h1>
          {user?.username && (
            <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">@{user.username}</p>
          )}
        </div>
      </div>

      <div className="absolute -bottom-12 right-0 hidden md:flex gap-3">
        {/* Placeholder for future header actions */}
      </div>
    </div>
  );
};

export default ProfileHeader;