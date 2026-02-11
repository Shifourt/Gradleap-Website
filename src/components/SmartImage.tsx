import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  maxSizeKB?: number; // Optional override
  fallbackSrc?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({ 
  src, 
  maxSizeKB = 100, // Global Default: 100KB
  fallbackSrc = 'https://placehold.net/default.png', 
  ...props 
}) => {
  const [imageSrc, setImageSrc] = useState<string>(fallbackSrc);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkImageSize = async () => {
      try {
        // 1. HEAD request: Get file info without downloading the whole body
        const response = await axios.head(src);
        const contentLength = response.headers['content-length'];

        if (contentLength) {
          const sizeInKB = parseInt(contentLength, 10) / 1024;
          
          if (sizeInKB > maxSizeKB) {
            console.warn(`[Image Blocked] ${src} is ${sizeInKB.toFixed(2)}KB (Limit: ${maxSizeKB}KB)`);
            setImageSrc(fallbackSrc); // Show placeholder if too big
          } else {
            setImageSrc(src); // Allow if small enough
          }
        } else {
          // If server doesn't send size, we decide whether to risk it or block it.
          // Usually, we allow it:
          setImageSrc(src);
        }
      } catch (error) {
        console.error("Error checking image size", error);
        setImageSrc(fallbackSrc);
      } finally {
        setLoading(false);
      }
    };

    if (src) {
      checkImageSize();
    }
  }, [src, maxSizeKB, fallbackSrc]);

  if (loading) return <span>Loading...</span>;

  return <img src={imageSrc} {...props} />;
};