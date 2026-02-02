import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const ebookService = {
  // Get all ebooks
  getAllEbooks: async (params?: { category?: string; search?: string }) => {
    const response = await axios.get(`${API_URL}/books/`, { params });
    return response.data;
  },

  // Get ebook categories
  getCategories: async () => {
    const response = await axios.get(`${API_URL}/book-categories/`);
    return response.data;
  },

  // Get single ebook detail by slug
  getEbookBySlug: async (slug: string) => {
    const response = await axios.get(`${API_URL}/books/`);
    const ebooks = response.data;
    const normalizedSlug = slug.toLowerCase().replace(/_/g, '-');
    return ebooks.find((e: any) => e.slug.toLowerCase().replace(/_/g, '-') === normalizedSlug);
  }
};