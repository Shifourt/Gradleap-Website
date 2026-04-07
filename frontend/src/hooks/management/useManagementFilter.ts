import { useMemo } from 'react';

/**
 * Performance-optimized hook for searching and filtering collections.
 * Uses useMemo to ensure that complex filtering only happens when necessary.
 */
export function useManagementFilter<T>(
    items: T[],
    searchTerm: string,
    searchKeys: (keyof T)[],
    additionalFilters?: (item: T) => boolean
) {
    return useMemo(() => {
        if (!items) return [];
        
        return items.filter(item => {
            // Check Search Term
            const matchesSearch = searchTerm === '' || searchKeys.some(key => {
                const value = item[key];
                return String(value || '').toLowerCase().includes(searchTerm.toLowerCase());
            });

            // Check Additional Filters
            const passesAdditional = additionalFilters ? additionalFilters(item) : true;

            return matchesSearch && passesAdditional;
        });
    }, [items, searchTerm, searchKeys, additionalFilters]);
}
