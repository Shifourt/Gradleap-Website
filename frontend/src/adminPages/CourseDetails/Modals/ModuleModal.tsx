import React from 'react';
import ReactDOM from 'react-dom';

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
                className="bg-white dark:bg-slate-900 rounded-[2rem] w-full max-w-md shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] p-8 relative z-[100001] border border-slate-200 dark:border-slate-800 opacity-100 visible"
            >
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white font-jakarta uppercase tracking-tight">
                        {isEditing ? 'Edit Module' : 'Create Module'}
                    </h3>
                </div>

                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid grid-cols-4 gap-4">
                        <div className="col-span-3">
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Module Title</label>
                            <input 
                                required 
                                autoFocus
                                value={moduleData.title} 
                                onChange={e => setModuleData({ ...moduleData, title: e.target.value })} 
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold dark:text-white transition-all text-black" 
                            />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Order</label>
                            <input type="number" required value={moduleData.order} onChange={e => setModuleData({ ...moduleData, order: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold dark:text-white transition-all text-black" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Description</label>
                        <textarea value={moduleData.description} onChange={e => setModuleData({ ...moduleData, description: e.target.value })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold min-h-[100px] dark:text-white transition-all text-black" />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all">
                            {isSubmitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update' : 'Create')}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};
