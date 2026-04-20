import api from './axios';
import { Resource } from '../types/shop';

const safeExtract = (data: any): any[] => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  if (data && Array.isArray(data.data)) return data.data;
  return [];
};

/**
 * Fetch all active free resources
 */
export const getResources = async (): Promise<Resource[]> => {
  const res = await api.get('/resources/') as any;
  return safeExtract(res);
};

/**
 * Trigger secure download for a resource
 */
export const downloadResource = async (slug: string, title: string) => {
  const data = await api.get(`/resources/${slug}/download/`, {
    responseType: 'blob',
  }) as any;
  
  const url = window.URL.createObjectURL(new Blob([data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${title}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.parentNode?.removeChild(link);
  window.URL.revokeObjectURL(url);
  return true;
};
