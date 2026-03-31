import React, { useState, useEffect } from 'react';
import { getMediaUrl } from '../utils/mediaUrl';
import { m, AnimatePresence } from 'framer-motion';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  maxSizeKB?: number; // Accept but do not forward to DOM
}

/**
 * ⚡️ SmartImage (Optimized for 3G)
 * Replaces the old size-blocking experimental component.
 * Uses blurred transitions and lazy loading by default.
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  fallbackSrc = 'https://placehold.net/default.png',
  className = "",
  maxSizeKB: _maxSizeKB, // Destructure to avoid spreading to DOM
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const resolvedSrc = getMediaUrl(src) || fallbackSrc;

  return (
    <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${className}`}>
      <img
        src={resolvedSrc}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          isLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-md'
        } ${className}`}
        {...props}
      />
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
      )}
    </div>
  );
};