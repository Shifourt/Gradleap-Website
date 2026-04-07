import api from './axios';
import { Book, Category } from '../types/shop';

const safeExtract = (data: any): any[] => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  if (data && Array.isArray(data.data)) return data.data;
  return [];
};

export const bookService = {
  getAllBooks: async (params = {}): Promise<Book[]> => {
    const res = await api.get('/books/', { params }) as any;
    return safeExtract(res);
  },

  getCategories: async (): Promise<Category[]> => {
    const res = await api.get('/book-categories/') as any;
    return safeExtract(res);
  },

  getBookBySlug: async (slug: string): Promise<Book | null> => {
    try {
      return await api.get(`/books/${slug}/`);
    } catch (error) {
      const res = await api.get('/books/') as any;
      const books = safeExtract(res);
      const normalizedSlug = slug.toLowerCase().replace(/_/g, '-');
      return books.find((b) => b.slug.toLowerCase().replace(/_/g, '-') === normalizedSlug) || null;
    }
  }
};