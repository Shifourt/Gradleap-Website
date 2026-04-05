import api from './axios';

export const bookService = {
  getAllBooks: async (params = {}) => {
    const data = await api.get('/books/', { params }) as any;
    return Array.isArray(data) ? data : (data.results || []);
  },

  getCategories: async () => {
    return api.get('/book-categories/');
  },

  getBookBySlug: async (slug: string) => {
    try {
      return await api.get(`/books/${slug}/`);
    } catch (error) {
      const data = await api.get('/books/') as any;
      const books = Array.isArray(data) ? data : (data.results || []);
      
      if (!Array.isArray(books)) return null;

      const normalizedSlug = slug.toLowerCase().replace(/_/g, '-');
      return books.find((b) => b.slug.toLowerCase().replace(/_/g, '-') === normalizedSlug);
    }
  }
};