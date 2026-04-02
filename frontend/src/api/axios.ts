import axios from 'axios';
import { storage } from '../utils/storage';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = storage.getToken();
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }

  // 🚀 CACHE BUSTING: Automatically add a timestamp to all GET requests 
  // to ensure we never serve stale data from the browser's disk cache.
  if (config.method === 'get') {
    config.params = {
      ...config.params,
      _t: Date.now()
    };
  }

  return config;
});

api.interceptors.response.use((response) => {
  return response;
});

export default api;