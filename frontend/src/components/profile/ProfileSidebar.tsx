import React from 'react';
import { Briefcase, MapPin, Mail, Phone } from 'lucide-react';
import { InfoRow } from './ProfileUI';

interface ProfileSidebarProps {
  user: any;
}

const ProfileSidebar: React.FC<ProfileSidebarProps> = ({ user }) => {
  return (
    <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800">
      <h3 className="font-black text-xs uppercase tracking-[0.2em] mb-6 text-primary">Student Bio</h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium mb-8">
        {user?.bio || "No bio added yet. Tell the community about your learning goals!"}
      </p>
      
      <div className="space-y-4">
        <InfoRow icon={Briefcase} label="Occupation" value={user?.occupation} />
        <InfoRow icon={MapPin} label="Location" value={user?.address} />
        <InfoRow icon={Mail} label="Email" value={user?.email} />
        
        {/* ✅ Username Fallback Fix */}
        <InfoRow 
          icon={Phone} 
          label="Contact" 
          value={user?.username || (user?.email ? `@${user.email.split('@')[0]}` : 'Not Provided')} 
        />
      </div>
    </div>
  );
};

export default ProfileSidebar;