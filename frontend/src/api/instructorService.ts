import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const instructorService = {
  getInstructors: async () => {
    const response = await axios.get(`${API_URL}/instructors/`);
    return response.data.results;
  }
};