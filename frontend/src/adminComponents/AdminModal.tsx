import React, { ReactNode } from 'react';
import ReactDOM from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../utils/cn';

interface AdminModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    maxWidth?: string;
    mode?: 'center' | 'drawer';
}

export const AdminModal = ({ 
    isOpen, 
    onClose, 
    title, 
    children, 
    maxWidth = "max-w-4xl",
    mode = 'center'
}: AdminModalProps) => {
    if (!isOpen) return null;

    const isDrawer = mode === 'drawer';

    return ReactDOM.createPortal(
        <div className={cn(
            "fixed inset-0 z-[99999] flex p-0 isolate",
            isDrawer ? "justify-end" : "items-center justify-center md:p-4"
        )}>
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/10 md:bg-slate-900/40"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className={cn(
                "relative bg-white shadow-2xl border-slate-200 flex flex-col z-10 overflow-hidden transition-all duration-200",
                isDrawer 
                    ? "h-full w-full sm:w-[500px] border-l animate-in slide-in-from-right duration-200" 
                    : `md:rounded-xl w-full h-full md:h-auto ${maxWidth} border md:max-h-[95vh]`
            )}>
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-white sticky top-0">
                    <h2 className="text-xs md:text-sm font-black text-slate-800 uppercase tracking-tight">{title}</h2>
                    <button
                        onClick={onClose}
                        className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                    {children}
                </div>
            </div>
        </div>,
        document.body
    );
};
