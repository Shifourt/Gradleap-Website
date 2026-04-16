/**
 * ⚡️ Meta Pixel Event Wrapper
 * Standardized utility for tracking student interactions.
 */

export const fbEvent = (name: string, data: Record<string, any> = {}, eventId?: string) => {
  if (import.meta.env.DEV && name === 'Purchase' && !eventId) {
    console.error("🕵️‍♂️ [Meta Pixel Debug]: DANGER! Purchase event fired WITHOUT an eventID. Deduplication will fail!");
  }

  if (typeof window.fbq === 'function') {
    if (eventId) {
      // 🕵️‍♂️ Meta Deduplication: Linking Browser + Server events using a shared ID
      window.fbq('track', name, data, { eventID: eventId });
    } else {
      window.fbq('track', name, data);
    }
  } else if (import.meta.env.DEV) {
    console.warn(`🚀 [Meta Pixel]: Event [${name}] payload:`, data, "ID:", eventId);
  }
};

/**
 * 🔐 Advanced Matching: Send hashed user data to Meta for better attribution.
 * Must be called as soon as user email/phone is known (e.g., Login or Checkout)
 */
export const fbIdentify = (email?: string, phone?: string) => {
  if (typeof window.fbq === 'function' && (email || phone)) {
    const pixelId = '2677457099287860'; // As seen in your screenshot
    const identityData: Record<string, string> = {};
    
    if (email) identityData.em = email.trim().toLowerCase();
    if (phone) identityData.ph = phone.trim().replace(/[^0-9]/g, '');

    // 🕵️‍♂️ Safe Re-Initialization with User Data
    window.fbq('init', pixelId, identityData);
    if (import.meta.env.DEV) {
      console.log(`🔐 [Meta Pixel]: Advanced Matching identified user with:`, identityData);
    }
  }
};
