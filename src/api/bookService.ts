import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const bookService = {
  getAllBooks: async (params = {}) => {
    const response = await axios.get(`${API_URL}/books/`, { params });
    // If the API is paginated, return response.data.results
    // If it's still a list, return response.data
    return response.data.results;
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
      
      // Handle the object vs array logic here too
      const data = response.data;
      const books = data.results;
      
      if (!books) return null;

      const normalizedSlug = slug.toLowerCase().replace(/_/g, '-');
      return books.find((b) => b.slug.toLowerCase().replace(/_/g, '-') === normalizedSlug);
    }
  }
};