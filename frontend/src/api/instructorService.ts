import api from './axios';

export const instructorService = {
  getInstructors: async () => {
    const data = await api.get('/instructors/') as any;
    return data.results || data;
  }
};
