import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const bookService = {
  getAllBooks: async (params = {}) => {
    const response = await axios.get(`${API_URL}/books/`, { params });
    // ✅ FIX: Check if .results exists (paginated), otherwise return the data itself (array)
    return response.data.results || response.data;
  },

  getCategories: async () => {
    const response = await axios.get(`${API_URL}/book-categories/`);
    return response.data;
  },

  getBookBySlug: async (slug) => {
    try {
      const response = await axios.get(`${API_URL}/books/${slug}/`);
      return response.data;
    } catch (error) {
      console.warn("Detail endpoint failed, falling back to list filter:", error);
      const response = await axios.get(`${API_URL}/books/`);
      
      // ✅ FIX: Consistent data handling for fallback
      const data = response.data;
      const books = data.results || data;
      
      if (!Array.isArray(books)) return null;

      const normalizedSlug = slug.toLowerCase().replace(/_/g, '-');
      return books.find((b) => b.slug.toLowerCase().replace(/_/g, '-') === normalizedSlug);
    }
  }
};