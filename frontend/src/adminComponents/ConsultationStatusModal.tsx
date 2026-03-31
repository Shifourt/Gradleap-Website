import React, { useState, useEffect } from 'react';

interface ConsultationStatusModalProps {
    currentStatus: 'Scheduled' | 'Completed' | 'Cancelled' | 'NEW' | 'CONTACTED' | 'CLOSED';
    onSubmit: (newStatus: 'Scheduled' | 'Completed' | 'Cancelled' | 'NEW' | 'CONTACTED' | 'CLOSED') => Promise<void>;
    isLoading?: boolean;
}

export const ConsultationStatusModal = ({ currentStatus, onSubmit, isLoading }: ConsultationStatusModalProps) => {
    const [status, setStatus] = useState<'Scheduled' | 'Completed' | 'Cancelled' | 'NEW' | 'CONTACTED' | 'CLOSED'>(currentStatus);

    useEffect(() => {
        setStatus(currentStatus);
    }, [currentStatus]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(status);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Update Status</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                >
                    <option value="NEW">New Request</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="CLOSED">Closed</option>
                </select>
            </div>

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 mt-6">
                <button
                    type="submit"
                    disabled={isLoading || status === currentStatus}
                    className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20 disabled:opacity-50"
                >
                    {isLoading ? 'Updating...' : 'Update Status'}
                </button>
            </div>
        </form>
    );
};
