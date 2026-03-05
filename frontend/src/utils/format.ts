import { format as dateFnsFormat, parseISO } from 'date-fns';

/**
 * Standard date formatting for GradLeap
 * Default: MMM d, yyyy (e.g. Oct 24, 2023)
 */
export const formatDate = (date: string | number | Date, formatString = 'MMM d, yyyy') => {
    try {
        const d = typeof date === 'string' ? parseISO(date) : date;
        return dateFnsFormat(d, formatString);
    } catch (error) {
        console.error('Error formatting date:', error);
        return 'Invalid Date';
    }
};

/**
 * Standard time formatting
 * Default: h:mm a (e.g. 2:30 PM)
 */
export const formatTime = (date: string | number | Date) => {
    return formatDate(date, 'h:mm a');
};

/**
 * Full date and time
 * Example: Oct 24, 2:30 PM
 */
export const formatDateTime = (date: string | number | Date) => {
    return formatDate(date, 'MMM d, h:mm a');
};

/**
 * Currency formatting for BDT (৳)
 */
export const formatCurrency = (amount: number | string) => {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    return new Intl.NumberFormat('en-BD', {
        style: 'currency',
        currency: 'BDT',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(num || 0).replace('BDT', '৳').trim();
};
