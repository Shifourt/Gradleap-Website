import React, { useState, useEffect } from 'react';
import ReactPlayer from 'react-player';
import { Loader2, AlertCircle } from 'lucide-react';

interface Props {
  videoUrl: string;
}

const VideoPlayer = ({ videoUrl }: Props) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Reset state when URL changes
  useEffect(() => {
    setHasError(false);
    setIsLoading(true);
  }, [videoUrl]);

  if (!videoUrl) return null;

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-slate-400">
        <AlertCircle size={40} className="mb-2 text-red-500" />
        <p className="text-xs font-bold uppercase tracking-wider">Video Unavailable</p>
        <p className="text-[10px] mt-1">Format not supported or link expired.</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-black group">
      
      {/* 1. Loading Spinner (Visible until video is ready) */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <Loader2 className="animate-spin text-primary" size={40} />
        </div>
      )}

      {/* 2. The Universal Player */}
      <ReactPlayer
        url={videoUrl}
        width="100%"
        height="100%"
        controls={true}
        playing={true} // Auto-play when lesson is selected
        
        // Handlers
        onReady={() => setIsLoading(false)}
        onBuffer={() => setIsLoading(true)}
        onBufferEnd={() => setIsLoading(false)}
        onError={(e) => {
          console.error("Video Error:", e);
          setHasError(true);
          setIsLoading(false);
        }}
        
        // Config for specific sources
        config={{
          youtube: {
            playerVars: { showinfo: 1, modestbranding: 1 }
          },
          file: {
            attributes: {
              controlsList: 'nodownload', // Basic protection
              disablePictureInPicture: false,
            }
          }
        }}
      />
    </div>
  );
};

export default VideoPlayer;