import React from 'react';
import { User } from 'lucide-react';
import { getMediaUrl } from '../../utils/mediaUrl';

interface UserAvatarProps {
    user?: {
        photo?: string;
        name?: string;
        username?: string;
    } | null;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
}

const sizeClasses = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
};

const iconSizes = {
    xs: 12,
    sm: 16,
    md: 20,
    lg: 32,
    xl: 48,
};

export const UserAvatar: React.FC<UserAvatarProps> = ({ user, size = 'md', className = '' }) => {
    const resolvedUrl = getMediaUrl(user?.photo);
    const displayName = user?.name || user?.username || 'User';

    return (
        <div className={`shrink-0 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 ${sizeClasses[size]} ${className}`}>
            {resolvedUrl ? (
                <img
                    src={resolvedUrl}
                    alt={displayName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = 'none';
                        (e.currentTarget.parentElement as HTMLElement).innerHTML = '<div class="text-slate-400"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>';
                    }}
                />
            ) : (
                <User size={iconSizes[size]} className="text-slate-400" />
            )}
        </div>
    );
};
