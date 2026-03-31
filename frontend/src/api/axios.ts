import axios from 'axios';
import { storage } from '../utils/storage';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 🧠 Simple In-Memory Cache
const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 Minutes

api.interceptors.request.use((config) => {
  const token = storage.getToken();
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }

  /* 
  // 🚀 CACHE LOGIC: Only for GET requests, excluding cart, courses, and lessons (to ensure progress sync)
  if (config.method === 'get' && 
      !config.url?.includes('/order/cart/') && 
      !config.url?.includes('/courses/') && 
      !config.url?.includes('/lessons/') &&
      !config.url?.includes('/support/')) {
    const cacheKey = config.url + JSON.stringify(config.params || {});
    const cachedResponse = cache.get(cacheKey);

    if (cachedResponse && (Date.now() - cachedResponse.timestamp < CACHE_TTL)) {
      console.log(`⚡️ Cache Hit: ${config.url}`);
      config.adapter = () => Promise.resolve({
        data: cachedResponse.data,
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
  }
  */

  return config;
});

api.interceptors.response.use((response) => {
/*
  // Store successful GET responses in cache, excluding cart, courses, and lessons
  if (response.config.method === 'get' && 
      !response.config.url?.includes('/order/cart/') && 
      !response.config.url?.includes('/courses/') && 
      !response.config.url?.includes('/lessons/') &&
      !response.config.url?.includes('/support/')) {
    const cacheKey = response.config.url + JSON.stringify(response.config.params || {});
    cache.set(cacheKey, {
      data: response.data,
      timestamp: Date.now()
    });
  }
*/
  return response;
});

export default api;