import React from 'react';
import ReactDOM from 'react-dom';
import { Plus, X } from 'lucide-react';
import { getAdminInstructors } from '../../../api/adminService';
import { Instructor } from '../../../utils/adminTypes';

interface BatchModalProps {
    isEditing: boolean;
    isSubmitting: boolean;
    batchData: any;
    setBatchData: (data: any | ((prev: any) => any)) => void;
    onSubmit: (e: React.FormEvent) => void;
    onClose: () => void;
}

export const BatchModal: React.FC<BatchModalProps> = ({
    isEditing, isSubmitting, batchData, setBatchData, onSubmit, onClose
}) => {
    const [instructors, setInstructors] = React.useState<Instructor[]>([]);

    React.useEffect(() => {
        const loadInstructors = async () => {
            try {
                const data = await getAdminInstructors();
                setInstructors(data);
            } catch (err) {
                console.error("Failed to load instructors", err);
            }
        };
        loadInstructors();
    }, []);

    React.useEffect(() => {
        if (!isEditing && batchData.name) {
            setBatchData((prev: any) => ({
                ...prev,
                slug: batchData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
            }));
        }
    }, [batchData.name, isEditing]);

    return ReactDOM.createPortal(
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 isolate">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer" onClick={onClose} />
            
            <div 
                className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-lg shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] p-6 relative z-[100001] border border-slate-200 dark:border-slate-800"
            >
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">{isEditing ? 'Edit Batch' : 'New Batch'}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={onSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className={`${isEditing ? 'col-span-1' : 'col-span-2'}`}>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Batch Name</label>
                            <input required value={batchData.name} onChange={e => setBatchData({ ...batchData, name: e.target.value })} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-xs dark:text-white" placeholder="e.g. Batch 04" />
                        </div>
                        {isEditing && (
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Slug</label>
                                <input required value={batchData.slug} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 rounded-xl text-[10px] font-bold text-slate-400" disabled />
                            </div>
                        )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Start Date</label>
                            <input type="date" required value={batchData.start_date} onChange={e => setBatchData({ ...batchData, start_date: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">End Date</label>
                            <input type="date" required value={batchData.end_date} onChange={e => setBatchData({ ...batchData, end_date: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Enrollment Start</label>
                            <input type="date" required value={batchData.enrollment_start_date} onChange={e => setBatchData({ ...batchData, enrollment_start_date: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Enrollment End</label>
                            <input type="date" required value={batchData.enrollment_end_date} onChange={e => setBatchData({ ...batchData, enrollment_end_date: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 ml-1 tracking-widest">Max Students (Capacity)</label>
                            <input type="number" required value={batchData.capacity} onChange={e => setBatchData({ ...batchData, capacity: parseInt(e.target.value) })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-xs" />
                        </div>
                    </div>

                    <div className="flex gap-2 pt-3 border-t border-slate-50">
                        <button type="button" onClick={onClose} className="flex-1 py-2 text-[10px] font-black uppercase text-slate-400 hover:bg-slate-50 rounded-lg">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase shadow-lg shadow-blue-500/10">
                            {isSubmitting ? 'Saving...' : (isEditing ? 'Update Batch' : 'Create Batch')}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};
