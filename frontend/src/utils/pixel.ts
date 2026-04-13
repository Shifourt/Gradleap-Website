/**
 * ⚡️ Meta Pixel Event Wrapper
 * Standardized utility for tracking student interactions.
 */

export const fbEvent = (name: string, data: Record<string, any> = {}, eventId?: string) => {
  if (typeof window.fbq === 'function') {
    if (eventId) {
      // 🕵️‍♂️ Meta Deduplication: Linking Browser + Server events using a shared ID
      window.fbq('track', name, data, { eventID: eventId });
    } else {
      window.fbq('track', name, data);
    }
  } else if (import.meta.env.DEV) {
    console.warn(`⚠️ Meta Pixel missing. Event [${name}] dropped.`, data);
  }
};
