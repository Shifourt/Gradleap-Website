import axios from 'axios';
import { storage } from '../utils/storage';

const api = axios.create({
  // Local dev fallback so registration works even without frontend/.env.
  // Production must set VITE_API_URL in the hosting dashboard.
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/v1',
});

// Create a custom event for global notifications
export const emitGlobalError = (message: string) => {
  window.dispatchEvent(new CustomEvent('gradleap-error', { detail: message }));
};

api.interceptors.request.use((config) => {
  const token = storage.getToken();
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }

  // 🚀 AUTO-DETECT FORM DATA: If it's FormData, let the browser handle Content-Type
  if (config.data instanceof FormData) {
    if (config.headers) {
      delete config.headers['Content-Type'];
    }
  }

  // 🚀 CACHE BUSTING: Automatically add a timestamp to all GET requests
  if (config.method === 'get') {
    config.params = {
      ...config.params,
      _t: Date.now()
    };
  }

  return config;
});

api.interceptors.response.use(
  (response) => response.data, // Strip .data everywhere
  (error) => {
    const status = error.response?.status;
    const errorMessage = error.response?.data?.detail || error.response?.data?.message || "Something went wrong. Please try again.";

    // 1. Handle Session Expiry (401)
    if (status === 401) {
      console.warn("🛡️ Security: Unauthorized detected. Resetting session...");
      storage.removeToken();
      storage.removeUser();
      
      // Clear persistence and redirect
      if (!window.location.pathname.includes('/login')) {
        const isAppAdmin = window.location.pathname.includes('admin');
        window.location.href = isAppAdmin ? '/admin/login' : '/'; 
      }
    }

    // 2. Global "Auto-Nanny" Alerts for 400s and 500s
    // Don't show for 401 as it redirects
    if (status !== 401) {
      emitGlobalError(errorMessage);
    }

    return Promise.reject(error);
  }
);

export default api;