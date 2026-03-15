import React from 'react';
import { motion } from 'framer-motion';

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
    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-3xl w-full max-w-md shadow-2xl p-8">
                <h3 className="text-xl font-black mb-6">{isEditing ? 'Edit Module' : 'Create Module'}</h3>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid grid-cols-4 gap-4">
                        <div className="col-span-3">
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Module Title</label>
                            <input required value={moduleData.title} onChange={e => setModuleData({ ...moduleData, title: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold" />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Order</label>
                            <input type="number" required value={moduleData.order} onChange={e => setModuleData({ ...moduleData, order: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Description</label>
                        <textarea value={moduleData.description} onChange={e => setModuleData({ ...moduleData, description: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold min-h-[100px]" />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20">{isSubmitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update' : 'Create')}</button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};
