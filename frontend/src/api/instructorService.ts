import api from './axios';

const API_URL = import.meta.env.VITE_API_URL;

export const instructorService = {
  getInstructors: async () => {
    const data = await api.get('/instructors/');
    const result = Array.isArray(data.data) ? data.data : data.data.results;
    return result;
  }
};