import React from 'react';
import { motion } from 'framer-motion';

interface PageContainerProps {
    children: React.ReactNode;
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full';
    className?: string;
    withAnimation?: boolean;
}

const maxWidthClasses = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md',
    lg: 'max-w-screen-lg',
    xl: 'max-w-screen-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    '6xl': 'max-w-6xl',
    '7xl': 'max-w-7xl',
    full: 'max-w-full',
};

export const PageContainer: React.FC<PageContainerProps> = ({
    children,
    maxWidth = '7xl',
    className = '',
    withAnimation = true
}) => {
    const content = (
        <div className={`mx-auto w-full px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-10 ${maxWidthClasses[maxWidth]} ${className}`}>
            {children}
        </div>
    );

    if (withAnimation) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="min-h-screen"
            >
                {content}
            </motion.div>
        );
    }

    return <div className="min-h-screen">{content}</div>;
};
