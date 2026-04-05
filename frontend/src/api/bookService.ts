import api from './axios';

const API_URL = import.meta.env.VITE_API_URL;

export const bookService = {
  getAllBooks: async (params = {}) => {
    const response = await api.get('/books/', { params });
    const data = response as any;
    return data.results || data;
  },

  getCategories: async () => {
    return api.get('/book-categories/');
  },

  getBookBySlug: async (slug: string) => {
    try {
      return await api.get(`/books/${slug}/`);
    } catch (error) {
      const response = await api.get('/books/');
      const data = response as any;
      const books = data.results || data;
      
      if (!Array.isArray(books)) return null;

      const normalizedSlug = slug.toLowerCase().replace(/_/g, '-');
      return books.find((b) => b.slug.toLowerCase().replace(/_/g, '-') === normalizedSlug);
    }
  }
};