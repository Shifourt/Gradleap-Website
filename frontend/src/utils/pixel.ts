/**
 * ⚡️ Meta Pixel Event Wrapper
 * Standardized utility for tracking student interactions.
 */

export const fbEvent = (name: string, data: Record<string, any> = {}) => {
  if (typeof window.fbq === 'function') {
    // console.log(`🚀 Meta Pixel: Tracking [${name}]`, data);
    window.fbq('track', name, data);
  } else {
    // Fail-safe: Log to console in development if pixel is missing
    if (import.meta.env.DEV) {
      console.warn(`⚠️ Meta Pixel not initialized. Event [${name}] was not sent.`, data);
    }
  }
};
