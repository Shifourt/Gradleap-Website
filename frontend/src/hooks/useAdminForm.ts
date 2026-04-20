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

    // 1. Initial State Sync & Previews
    useEffect(() => {
        if (options.initialData) {
            setFormData(options.initialData as T);
            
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
    }, [JSON.stringify(options.initialData)]); 

    const slugify = (text: string) => {
        return text
            .toString()
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')     
            .replace(/[^\w-]+/g, '')  
            .replace(/--+/g, '-');    
    };

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target as any;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData(prev => {
            let nextValue = type === 'checkbox' ? checked : value;

            const numericFields = [
                'price', 'discounted_price', 'discount_percentage', 'stock', 'pages', 'weight', 
                'capacity', 'installment_count', 'installment_duration_days', 'installment_total_price', 
                'order', 'point', 'discount_value', 'min_purchase', 'usage_limit', 'total_questions',
                'quiz_duration', 'quiz_pass_percentage'
            ];
            if (numericFields.includes(name)) {
                nextValue = value === '' ? 0 : parseFloat(value) || 0;
            }

            const nextData = { ...prev, [name]: nextValue } as any;

            if (options.autoSlug && !options.initialData?.id && (name === 'title' || name === 'name')) {
                nextData.slug = slugify(value);
            }

            if (options.autoDiscount) {
                if (name === 'is_discounted') {
                    if (nextValue === true) {
                         if (!nextData.discount_percentage && !nextData.discounted_price) {
                             nextData.discount_percentage = 10;
                             nextData.discounted_price = Math.round(nextData.price * 0.9);
                         }
                    } else {
                        nextData.discount_percentage = 0;
                        nextData.discounted_price = 0;
                    }
                } else if (nextData.is_discounted) {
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

    // 2. HELPER: Convert state and files to FormData
    const getFormData = useCallback(() => {
        const data = new FormData();
        
        // Fields that should be handled as files if they exist in state as strings (URLs)
        const mediaFields = ['thumbnail', 'cover_image', 'photo', 'image', 'logo'];

        Object.entries(formData).forEach(([key, value]) => {
            // SKIP: If this is a media field and the value is a string (existing URL), 
            // DON'T append it to FormData. Django will keep the existing file if the field is missing/empty 
            // OR we'll append the actual File object later if a new one was selected.
            if (mediaFields.some(field => key.includes(field)) && typeof value === 'string') {
                return;
            }

            if (key === 'discounted_price' || key === 'discount_percentage') {
                if (!formData.is_discounted) {
                    data.append(key, '0');
                } else {
                    data.append(key, String(value ?? '0'));
                }
            } else if (Array.isArray(value)) {
                // Django MultiPartParser expects multiple appends with the same key.
                // IDs MUST be integers for DRF PrimaryKeyRelatedFields.
                value.forEach(item => {
                    const val = (key === 'courses' || key === 'books' || key === 'instructors') 
                        ? parseInt(String(item), 10) 
                        : String(item);
                    data.append(key, String(val));
                });
            } else {
                // For all other fields, don't append if it's explicitly null or undefined
                // This prevents sending strings like "undefined" to your Django backend
                if (value !== undefined && value !== null) {
                    data.append(key, String(value));
                } else {
                    data.append(key, '');
                }
            }
        });

        Object.entries(files).forEach(([key, file]) => {
            if (file) data.append(key, file);
        });

        return data;
    }, [formData, files]);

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
        getFormData,
        resetForm,
        isEditing: !!options.initialData?.id
    };
}
