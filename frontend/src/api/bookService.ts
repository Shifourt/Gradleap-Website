import api from './axios';

const API_URL = import.meta.env.VITE_API_URL;

export const bookService = {
  getAllBooks: async (params = {}) => {
    const response = await api.get('/books/', { params });
    return response.data.results || response.data;
  },

  getCategories: async () => {
    const response = await api.get('/book-categories/');
    return response.data;
  },

  getBookBySlug: async (slug: string) => {
    try {
      const response = await api.get(`/books/${slug}/`);
      return response.data;
    } catch (error) {
      const response = await api.get('/books/');
      const data = response.data;
      const books = data.results || data;
      
      if (!Array.isArray(books)) return null;

      const normalizedSlug = slug.toLowerCase().replace(/_/g, '-');
      return books.find((b) => b.slug.toLowerCase().replace(/_/g, '-') === normalizedSlug);
    }
  }
};