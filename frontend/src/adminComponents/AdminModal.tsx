import React, { ReactNode } from 'react';
import ReactDOM from 'react-dom';
import { X } from 'lucide-react';

interface AdminModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    maxWidth?: string;
}

export const AdminModal = ({ isOpen, onClose, title, children, maxWidth = "max-w-4xl" }: AdminModalProps) => {
    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-0 md:p-4 isolate">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/40 hidden md:block"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className={`relative bg-white dark:bg-slate-900 md:rounded-xl w-full h-full md:h-auto ${maxWidth} shadow-xl border border-slate-200 dark:border-slate-800 flex flex-col md:max-h-[95vh] z-10 no-scrollbar overflow-hidden`}>
                <div className="flex items-center justify-between px-4 md:px-5 py-3 md:py-3.5 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0">
                    <h2 className="text-sm md:text-base font-bold text-slate-800 dark:text-white uppercase tracking-tight">{title}</h2>
                    <button
                        onClick={onClose}
                        className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-4 md:p-5 custom-scrollbar pb-20 md:pb-5">
                    {children}
                </div>
            </div>
        </div>,
        document.body
    );
};
