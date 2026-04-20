import api from './axios';
import { Bundle } from '../utils/types';

const safeExtract = (data: any): any[] => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  if (data && Array.isArray(data.data)) return data.data;
  return [];
};

export const bundleService = {
  getAllBundles: async (): Promise<Bundle[]> => {
    // Public bundles endpoint (usually the same as admin but filtered for is_active)
    const res = await api.get('/bundles/') as any;
    return safeExtract(res);
  },

  getBundleBySlug: async (slug: string): Promise<Bundle | null> => {
    try {
      return await api.get(`/bundles/${slug}/`);
    } catch (error) {
      console.error("Failed to fetch bundle", error);
      return null;
    }
  }
};
