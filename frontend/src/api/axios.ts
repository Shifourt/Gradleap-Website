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
    // Note: Using 'Token' prefix as per backend docs
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export default api;