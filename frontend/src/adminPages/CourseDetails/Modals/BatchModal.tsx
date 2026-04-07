import React from 'react';
import ReactDOM from 'react-dom';
import { Plus, AlertCircle, X, Users as UsersIcon } from 'lucide-react';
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
                className="bg-white dark:bg-slate-900 rounded-[2rem] w-full max-w-lg shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] p-8 relative z-[100001] border border-slate-200 dark:border-slate-800 opacity-100 visible h-fit"
            >
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{isEditing ? 'Edit Batch' : 'Create New Batch'}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <Plus className="w-6 h-6 rotate-45" />
                    </button>
                </div>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className={`${isEditing ? 'col-span-1' : 'col-span-2'}`}>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Batch Name</label>
                            <input required value={batchData.name} onChange={e => setBatchData({ ...batchData, name: e.target.value })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black" placeholder="e.g. Batch 04" />
                        </div>
                        {isEditing && (
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Slug</label>
                                <input required value={batchData.slug} onChange={e => setBatchData({ ...batchData, slug: e.target.value })} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold dark:text-white text-black opacity-60" placeholder="e.g. batch-04" disabled />
                            </div>
                        )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Start Date</label>
                            <input type="date" required value={batchData.start_date} onChange={e => setBatchData({ ...batchData, start_date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">End Date</label>
                            <input type="date" required value={batchData.end_date} onChange={e => setBatchData({ ...batchData, end_date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Enrollment Start</label>
                            <input type="date" required value={batchData.enrollment_start_date} onChange={e => setBatchData({ ...batchData, enrollment_start_date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Enrollment End</label>
                            <input type="date" required value={batchData.enrollment_end_date} onChange={e => setBatchData({ ...batchData, enrollment_end_date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" />
                        </div>
                    </div>
                    {/* Instructor Assignment Section */}
                    <div className="space-y-3 pt-2">
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest flex items-center justify-between">
                            <span>Assign Instructors</span>
                            <span className="text-[8px] text-blue-500 lowercase italic">Optional: defaults to course instructors</span>
                        </label>
                        
                        {/* Selected Tags */}
                        <div className="flex flex-wrap gap-2 mb-2">
                            {(batchData.instructors || []).map((id: string) => {
                                const inst = instructors.find(i => String(i.id) === String(id));
                                return (
                                    <div key={id} className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-600 text-white rounded-lg text-[9px] font-black uppercase shadow-sm">
                                        <span>{inst?.name || 'Loading...'}</span>
                                        <button 
                                            type="button" 
                                            onClick={() => setBatchData((prev: any) => ({
                                                ...prev,
                                                instructors: (prev.instructors || []).filter((i: string) => i !== id)
                                            }))}
                                            className="hover:text-rose-200 transition-colors"
                                        >
                                            <X size={10} />
                                        </button>
                                    </div>
                                );
                            })}
                            {(batchData.instructors || []).length === 0 && (
                                <div className="text-[9px] font-bold text-slate-400 italic">No specific instructors assigned...</div>
                            )}
                        </div>

                        {/* Dropdown */}
                        <div className="relative">
                            <select
                                value=""
                                onChange={(e) => {
                                    const val = e.target.value;
                                    if (val && !(batchData.instructors || []).includes(val)) {
                                        setBatchData((prev: any) => ({
                                            ...prev,
                                            instructors: [...(prev.instructors || []), val]
                                        }));
                                    }
                                }}
                                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-xs appearance-none cursor-pointer hover:border-blue-300 transition-all dark:text-white"
                            >
                                <option value="">+ Add Instructor...</option>
                                {instructors
                                    .filter(inst => !(batchData.instructors || []).includes(String(inst.id)))
                                    .map(inst => (
                                        <option key={inst.id} value={inst.id}>{inst.name}</option>
                                    ))
                                }
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <Plus size={14} />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest flex items-center justify-between">
                                <span>Price (৳)</span>
                                <span className="text-[8px] text-blue-500 lowercase">0 for course price</span>
                            </label>
                            <input type="number" value={batchData.price} onChange={e => setBatchData({ ...batchData, price: parseFloat(e.target.value) })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" placeholder="0" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Student Capacity</label>
                            <input type="number" required value={batchData.capacity} onChange={e => setBatchData({ ...batchData, capacity: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black" />
                        </div>
                    </div>

                    {/* Installment Settings */}
                    <div className="pt-4 border-t border-slate-100">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h4 className="text-xs font-black text-slate-900 uppercase tracking-tight">Installment Plan</h4>
                                <p className="text-[10px] text-slate-400">Enable installment payments for this batch</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    checked={batchData.allow_installments} 
                                    onChange={e => setBatchData({ ...batchData, allow_installments: e.target.checked })}
                                    className="sr-only peer" 
                                />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                        </div>

                        {batchData.allow_installments && (
                            <div className="grid grid-cols-3 gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                                <div className="col-span-3">
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-widest flex items-center justify-between">
                                        <span>Total Price (Installment)</span>
                                        <span className="text-[8px] text-blue-500 lowercase">0 for course setting</span>
                                    </label>
                                    <input type="number" value={batchData.installment_total_price} onChange={e => setBatchData({ ...batchData, installment_total_price: parseFloat(e.target.value) })} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black text-sm" placeholder="0" />
                                </div>
                                <div className="col-span-1">
                                    <label className="block text-[8px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Count</label>
                                    <input type="number" value={batchData.installment_count} onChange={e => setBatchData({ ...batchData, installment_count: parseInt(e.target.value) })} className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black text-xs text-center" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-[8px] font-black uppercase text-slate-400 mb-1.5 tracking-widest">Interval (Days)</label>
                                    <input type="number" value={batchData.installment_duration_days} onChange={e => setBatchData({ ...batchData, installment_duration_days: parseInt(e.target.value) })} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-black text-xs" />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all">
                            {isSubmitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Batch' : 'Create Batch')}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};
