import React from 'react';
import ReactDOM from 'react-dom';
import { X } from 'lucide-react';

interface ModuleModalProps {
    isEditing: boolean;
    isSubmitting: boolean;
    moduleData: { title: string, order: number, description: string };
    setModuleData: (data: any) => void;
    onSubmit: (e: React.FormEvent) => void;
    onClose: () => void;
}

export const ModuleModal: React.FC<ModuleModalProps> = ({
    isEditing, isSubmitting, moduleData, setModuleData, onSubmit, onClose
}) => {
    return ReactDOM.createPortal(
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 isolate">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer" 
                onClick={onClose} 
            />
            
            {/* Main Content Box - No more framer-motion */}
            <div 
                className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] p-6 relative z-[100001] border border-slate-200 dark:border-slate-800"
            >
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">
                        {isEditing ? 'Edit Module' : 'Create Module'}
                    </h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={onSubmit} className="space-y-3">
                    <div className="grid grid-cols-4 gap-3">
                        <div className="col-span-3">
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Title</label>
                            <input 
                                required 
                                value={moduleData.title} 
                                onChange={e => setModuleData({ ...moduleData, title: e.target.value })} 
                                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-xs dark:text-white" 
                            />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Order</label>
                            <input type="number" required value={moduleData.order} onChange={e => setModuleData({ ...moduleData, order: parseInt(e.target.value) })} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-xs dark:text-white" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Description</label>
                        <textarea value={moduleData.description} onChange={e => setModuleData({ ...moduleData, description: e.target.value })} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-xs min-h-[80px] dark:text-white" />
                    </div>
                    <div className="flex gap-2 pt-3">
                        <button type="button" onClick={onClose} className="flex-1 py-2 text-[10px] font-black uppercase text-slate-400 hover:bg-slate-50 rounded-lg">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase shadow-lg shadow-blue-500/10 hover:bg-blue-700 transition-all">
                            {isSubmitting ? 'Saving...' : (isEditing ? 'Update' : 'Create')}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};
