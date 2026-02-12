import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';

interface Props {
  videoUrl: string;
}

const VideoPlayer = ({ videoUrl }: Props) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Reset state whenever the lesson changes
    setLoading(true);
    setError(false);
  }, [videoUrl]);

  if (!videoUrl) return null;

  // --- 1. INTELLIGENT PARSER ---
  // Detects if it's YouTube and creates the perfect Embed URL
  const getYouTubeEmbed = (url: string) => {
    try {
      let videoId = '';
      
      if (url.includes('youtu.be')) {
        videoId = url.split('youtu.be/')[1].split('?')[0];
      } else if (url.includes('youtube.com/watch')) {
        const urlObj = new URL(url);
        videoId = urlObj.searchParams.get('v') || '';
      } else if (url.includes('youtube.com/embed')) {
        videoId = url.split('/embed/')[1].split('?')[0];
      }

      if (videoId) {
        // ?rel=0 -> No recommended videos from other channels
        // ?modestbranding=1 -> Minimal YouTube logo
        // ?autoplay=0 -> Wait for user interaction (Fixes "NotAllowedError")
        return `https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0&modestbranding=1&playsinline=1`;
      }
    } catch (e) {
      console.error("Error parsing YouTube URL", e);
    }
    return null;
  };

  const youtubeUrl = getYouTubeEmbed(videoUrl);

  return (
    <div className="relative w-full h-full bg-black group overflow-hidden rounded-lg">
      
      {/* --- LOADING SPINNER --- */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-900">
           <Loader2 className="animate-spin text-primary" size={40} />
        </div>
      )}

      {/* --- ERROR STATE --- */}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-slate-900 text-slate-400">
          <AlertCircle size={32} className="mb-2 text-rose-500" />
          <p className="text-xs font-bold uppercase tracking-wider">Video Unavailable</p>
        </div>
      )}

      {/* --- RENDERER SWITCH --- */}
      {youtubeUrl ? (
        // ✅ OPTION A: NATIVE YOUTUBE IFRAME (Zero-Crash Guarantee)
        <iframe
          className="w-full h-full relative z-0"
          src={youtubeUrl}
          title="Lesson Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={() => setLoading(false)}
        />
      ) : (
        // ✅ OPTION B: NATIVE HTML5 VIDEO (For direct MP4 files)
        <video
          className="w-full h-full object-contain"
          controls
          controlsList="nodownload"
          playsInline
          src={videoUrl}
          onLoadedData={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
        >
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
};

export default VideoPlayer;