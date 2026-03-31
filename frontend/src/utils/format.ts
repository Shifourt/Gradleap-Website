/**
 * Standard date formatting using NATIVE Intl.DateTimeFormat (0mg payload)
 * This replaces the heavy 'date-fns' library while maintaining brand consistency.
 */
export const formatDate = (date: string | number | Date, formatString = 'MMM d, yyyy') => {
    try {
        if (!date) return '---';
        const d = (typeof date === 'string' || typeof date === 'number') ? new Date(date) : date;
        if (isNaN((d as Date).getTime())) return 'Invalid Date';

        // Map common date-fns patterns to Intl options
        const isFull = formatString.includes('MMM d, yyyy');
        const options: Intl.DateTimeFormatOptions = isFull 
            ? { month: 'short', day: 'numeric', year: 'numeric' }
            : { month: 'short', day: 'numeric' };

        if (formatString.includes('h:mm a')) {
            options.hour = 'numeric';
            options.minute = '2-digit';
            options.hour12 = true;
        }

        return new Intl.DateTimeFormat('en-US', options).format(d);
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
