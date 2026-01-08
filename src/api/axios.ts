import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    // Note: Using 'Token' prefix as per your backend docs
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export default api;