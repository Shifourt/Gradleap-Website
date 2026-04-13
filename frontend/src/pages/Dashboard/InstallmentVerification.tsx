import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, CheckCircle2, XCircle, ArrowRight, RefreshCcw } from 'lucide-react';
import api from '../../api/axios';

const InstallmentVerification: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState<'success' | 'failed' | null>(null);
    const [errorMessage, setErrorMessage] = useState('');
    const hasVerified = useRef(false);

    useEffect(() => {
        const verify = async () => {
            if (hasVerified.current) return;
            hasVerified.current = true;

            const tran_id = searchParams.get('tran_id');
            const inst_id = searchParams.get('inst_id');
            const urlStatus = searchParams.get('status')?.toUpperCase();

            if (urlStatus === 'FAILED' || !tran_id || !inst_id) {
                setStatus('failed');
                setErrorMessage("Payment failed or invalid reference.");
                setLoading(false);
                return;
            }

            try {
                const res = await api.post('/order/installments/verify/', {
                    tran_id,
                    inst_id
                }) as any;

                if (res.status === 'success') {
                    // ⚡️ Meta Pixel: Purchase (Installment)
                    const { fbEvent } = await import('../../utils/pixel');
                    const eventId = String(tran_id);
                    fbEvent('Purchase', {
                        value: Number(res.amount || 0),
                        currency: 'BDT',
                        content_type: 'product',
                        content_ids: res.items?.map((item: any) => item.slug || String(item.id)),
                        transaction_id: eventId,
                        status: 'installment'
                    }, eventId);

                    setStatus('success');
                } else {
                    setStatus('failed');
                    setErrorMessage(res.message || "Verification failed.");
                }
            } catch (error: any) {
                setStatus('failed');
                setErrorMessage(error.response?.data?.message || "Server verification error.");
            } finally {
                setLoading(false);
            }
        };

        verify();
    }, [searchParams]);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 font-sans">
            <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-2xl text-center">
                {loading && (
                    <div className="flex flex-col items-center">
                        <Loader2 className="animate-spin text-primary mb-6" size={40} />
                        <h2 className="text-2xl font-black dark:text-white mb-2 uppercase">Verifying Installment...</h2>
                        <p className="text-slate-500 text-sm font-medium">Please wait while we confirm your payment.</p>
                    </div>
                )}

                {!loading && status === 'success' && (
                    <div className="flex flex-col items-center">
                        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle2 className="text-emerald-500" size={40} />
                        </div>
                        <h2 className="text-3xl font-black dark:text-white mb-2 uppercase italic tracking-tight">Payment <span className="text-emerald-500">Success!</span></h2>
                        <p className="text-slate-500 text-sm font-medium mb-8">Your installment has been updated successfully.</p>
                        
                        <button 
                            onClick={() => navigate('/dashboard/installments')} 
                            className="w-full bg-slate-900 dark:bg-emerald-500 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl transition-all hover:scale-[1.02] active:scale-95"
                        >
                            Back to Installments <ArrowRight size={16} />
                        </button>
                    </div>
                )}

                {!loading && status === 'failed' && (
                    <div className="flex flex-col items-center">
                        <div className="w-20 h-20 bg-rose-500/10 rounded-full flex items-center justify-center mb-6">
                            <XCircle className="text-rose-500" size={40} />
                        </div>
                        <h2 className="text-3xl font-black dark:text-white mb-2 uppercase italic tracking-tight">Payment <span className="text-rose-500">Failed</span></h2>
                        <p className="text-slate-500 text-sm font-medium mb-8">{errorMessage}</p>

                        <div className="flex flex-col w-full gap-3">
                            <button
                                onClick={() => window.location.reload()}
                                className="w-full bg-slate-100 dark:bg-slate-800 dark:text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                            >
                                <RefreshCcw size={16} /> Retry Verification
                            </button>
                            <button 
                                onClick={() => navigate('/dashboard/installments')} 
                                className="w-full text-slate-500 py-2 font-bold text-xs uppercase tracking-widest"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InstallmentVerification;
