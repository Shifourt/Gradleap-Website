import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

interface BatchModalProps {
    isEditing: boolean;
    isSubmitting: boolean;
    batchData: any;
    setBatchData: (data: any) => void;
    onSubmit: (e: React.FormEvent) => void;
    onClose: () => void;
}

export const BatchModal: React.FC<BatchModalProps> = ({
    isEditing, isSubmitting, batchData, setBatchData, onSubmit, onClose
}) => {
    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-3xl w-full max-w-lg shadow-2xl p-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-black">{isEditing ? 'Edit Batch' : 'Create New Batch'}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <Plus className="w-6 h-6 rotate-45" />
                    </button>
                </div>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Batch Name</label>
                        <input required value={batchData.name} onChange={e => setBatchData({ ...batchData, name: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" placeholder="e.g. Batch 04 - Special Edition" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Start Date</label>
                            <input type="date" required value={batchData.start_date} onChange={e => setBatchData({ ...batchData, start_date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">End Date</label>
                            <input type="date" required value={batchData.end_date} onChange={e => setBatchData({ ...batchData, end_date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Enrollment Start</label>
                            <input type="date" required value={batchData.enrollment_start_date} onChange={e => setBatchData({ ...batchData, enrollment_start_date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Enrollment End</label>
                            <input type="date" required value={batchData.enrollment_end_date} onChange={e => setBatchData({ ...batchData, enrollment_end_date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Price (৳)</label>
                            <input type="number" required value={batchData.price} onChange={e => setBatchData({ ...batchData, price: parseFloat(e.target.value) })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Student Capacity</label>
                            <input type="number" required value={batchData.capacity} onChange={e => setBatchData({ ...batchData, capacity: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" />
                        </div>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/20">
                            {isSubmitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Batch' : 'Create Batch')}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};
