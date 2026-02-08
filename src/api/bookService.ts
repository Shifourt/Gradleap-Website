import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const bookService = {
  // Get all books (Summary data)
  getAllBooks: async (params = {}) => {
    const response = await axios.get(`${API_URL}/books/`, { params });
    return response.data;
  },

  getCategories: async () => {
    const response = await axios.get(`${API_URL}/book-categories/`);
    return response.data;
  },

  // FIX: Fetch the specific book details from the backend
  getBookBySlug: async (slug) => {
    try {
      // Try to get the specific book details directly (Standard REST pattern)
      const response = await axios.get(`${API_URL}/books/${slug}/`);
      return response.data;
    } catch (error) {
      // Fallback: If the specific endpoint fails, try the list method as backup
      console.warn("Detail endpoint failed, falling back to list filter:", error);
      const response = await axios.get(`${API_URL}/books/`);
      const books = response.data;
      const normalizedSlug = slug.toLowerCase().replace(/_/g, '-');
      return books.find((b) => b.slug.toLowerCase().replace(/_/g, '-') === normalizedSlug);
    }
  }
};