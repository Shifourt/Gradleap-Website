// Helper function to resolve media URLs consistently
export const getMediaUrl = (path: string | undefined): string | null => {
    if (!path) return null;
    // Return immediately if it's already a full URL or a local blob
    if (path.startsWith('http') || path.startsWith('blob:') || path.startsWith('data:')) return path;

    // Cleanly remove /api/v1 from the base URL to get the root domain
    const API_BASE = import.meta.env.VITE_API_URL?.split('/api/v1')[0] || '';

    // Ensure there is a slash between the base and the path
    return `${API_BASE}${path.startsWith('/') ? '' : '/'}${path}`;
};
