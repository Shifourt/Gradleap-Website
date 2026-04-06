import { useState, useCallback, useEffect } from 'react';

interface UseAdminFormOptions<T> {
    initialData?: Partial<T>;
    autoSlug?: boolean;
    autoDiscount?: boolean;
}

export function useAdminForm<T extends Record<string, any>>(options: UseAdminFormOptions<T>) {
    const [formData, setFormData] = useState<T>(options.initialData as T || {} as T);
    const [files, setFiles] = useState<Record<string, File | null>>({});
    const [previews, setPreviews] = useState<Record<string, string>>({});

    // Initialize previews if initial data has existing URLs
    useEffect(() => {
        if (options.initialData) {
            const initialPreviews: Record<string, string> = {};
            Object.entries(options.initialData).forEach(([key, value]) => {
                if (typeof value === 'string' && (value.startsWith('http') || value.startsWith('/media/'))) {
                    const mediaFields = ['thumbnail', 'cover_image', 'photo', 'image', 'logo'];
                    if (mediaFields.some(field => key.includes(field))) {
                        initialPreviews[key] = value;
                    }
                }
            });
            setPreviews(initialPreviews);
        }
    }, [options.initialData]);

    const slugify = (text: string) => {
        return text
            .toString()
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')     // Replace spaces with -
            .replace(/[^\w-]+/g, '')  // Remove all non-word chars
            .replace(/--+/g, '-');    // Replace multiple - with single -
    };

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target as any;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData(prev => {
            let nextValue = type === 'checkbox' ? checked : value;

            // Handle numeric fields
            const numericFields = ['price', 'discounted_price', 'discount_percentage', 'stock', 'pages', 'weight', 'capacity', 'installment_count', 'installment_duration_days', 'installment_total_price', 'order', 'point'];
            if (numericFields.includes(name)) {
                nextValue = parseFloat(value) || 0;
            }

            const nextData = { ...prev, [name]: nextValue } as any;

            // 1. Auto Slugify (only on title/name change during creation)
            if (options.autoSlug && !options.initialData?.id && (name === 'title' || name === 'name')) {
                nextData.slug = slugify(value);
            }

            // 2. Smart Discount Logic (Globally)
            if (options.autoDiscount) {
                if (name === 'is_discounted') {
                    if (nextValue === true) {
                         // Enabling discount: set a default if currently 0
                         if (!nextData.discount_percentage && !nextData.discounted_price) {
                             nextData.discount_percentage = 10;
                             nextData.discounted_price = Math.round(nextData.price * 0.9);
                         }
                    } else {
                        // Disabling discount: clean up values so they don't leak to DB
                        nextData.discount_percentage = 0;
                        nextData.discounted_price = 0;
                    }
                } else if (nextData.is_discounted) {
                    // ONLY update discount numbers if the toggle is actually ON
                    const basePrice = (name === 'price') ? (nextValue as number) : (nextData.price || 0);

                    if (name === 'price' || name === 'discounted_price') {
                        const discPrice = (name === 'discounted_price') ? (nextValue as number) : (nextData.discounted_price || 0);
                        
                        if (basePrice > 0 && discPrice >= 0 && discPrice <= basePrice) {
                            nextData.discount_percentage = Math.round(((basePrice - discPrice) / basePrice) * 100);
                        }
                    } else if (name === 'discount_percentage') {
                        const percentage = nextValue as number;
                        if (basePrice > 0 && percentage >= 0) {
                            nextData.discounted_price = Math.round(basePrice - (basePrice * (percentage / 100)));
                        }
                    }
                }
            }

            return nextData as T;
        });
    }, [options.autoSlug, options.autoDiscount, options.initialData]);

    const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
        const file = e.target.files?.[0] || null;
        setFiles(prev => ({ ...prev, [fieldName]: file }));

        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviews(prev => ({ ...prev, [fieldName]: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    }, []);

    const resetForm = useCallback(() => {
        setFormData(options.initialData as T || {} as T);
        setFiles({});
        setPreviews({});
    }, [options.initialData]);

    return {
        formData,
        setFormData,
        files,
        setFiles,
        previews,
        setPreviews,
        handleChange,
        handleFileChange,
        resetForm
    };
}
