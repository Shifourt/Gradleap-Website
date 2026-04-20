import React, { useState } from 'react';
import { Download, FileText, Lock, Loader2 } from 'lucide-react';
import { SmartImage } from './SmartImage';
import { useAuth } from '../context/AuthContext';
import { downloadResource } from '../api/resourceService';
import { useNotification } from './NotificationContext';
import { useNavigate } from 'react-router-dom';

const ResourceCard = ({
    title,
    slug,
    description,
    thumbnail,
    download_count
}: any) => {
    const { user } = useAuth();
    const { showNotification } = useNotification();
    const navigate = useNavigate();
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownload = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!user) {
            showNotification("Please login to download this resource", "info");
            navigate('/login');
            return;
        }

        setIsDownloading(true);
        try {
            await downloadResource(slug, title);
            showNotification("Download started successfully!", "success");
        } catch (error) {
            console.error("Download failed:", error);
            showNotification("Failed to download resource. Please try again.", "error");
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <div className="group bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col h-full relative max-w-[320px] mx-auto w-full">
            {/* Image Section */}
            <div className="relative aspect-video overflow-hidden bg-slate-50 dark:bg-slate-950">
                <SmartImage
                    src={thumbnail}
                    alt={title}
                    maxSizeKB={150}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[9px] font-black uppercase tracking-widest text-white shadow-sm flex items-center gap-1.5 border border-white/10">
                        <FileText size={10} className="text-blue-400" />
                        Free Guide
                    </span>
                </div>

                {download_count > 0 && (
                    <div className="absolute top-3 right-3">
                        <span className="px-2 py-1 bg-white/10 backdrop-blur-md rounded-lg text-[8px] font-bold text-white/80 border border-white/5">
                            {download_count} Downloads
                        </span>
                    </div>
                )}
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-sm font-black text-slate-800 dark:text-white leading-tight mb-2 line-clamp-2 transition-colors">
                    {title}
                </h3>
                
                {description && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-3 mb-6 font-medium leading-relaxed">
                        {description}
                    </p>
                )}

                <div className="mt-auto">
                    <button
                        onClick={handleDownload}
                        disabled={isDownloading}
                        className={`
                            w-full h-11 rounded-xl transition-all flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest
                            ${isDownloading 
                                ? "bg-slate-100 text-slate-400 dark:bg-slate-800" 
                                : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white active:scale-95 shadow-md"
                            }
                        `}
                    >
                        {isDownloading ? (
                            <Loader2 size={16} className="animate-spin" />
                        ) : !user ? (
                            <>
                                <Lock size={14} className="opacity-50" />
                                Login to Download
                            </>
                        ) : (
                            <>
                                <Download size={14} />
                                Download PDF
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ResourceCard;
