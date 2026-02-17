import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, CheckCircle2, XCircle, ArrowRight, RefreshCcw } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import api from '../api/axios';

const PaymentVerification: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<'success' | 'failed' | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Ref to ensure verifying runs only once (React 18 double-mount protection)
  const hasVerified = useRef(false);

  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    const verifyPayment = async () => {
      if (hasVerified.current) return;
      hasVerified.current = true;

      const urlStatus = searchParams.get('status')?.toUpperCase();
      const urlError = searchParams.get('error');

      // 1. Fail fast if the Gateway explicitly says "FAILED" in the URL
      if (urlStatus === 'FAILED' || urlStatus === 'CANCELLED' || urlError) {
        setStatus('failed');
        setErrorMessage("Payment was cancelled or failed at the gateway.");
        setLoading(false);
        return;
      }

      // 2. Vacuum up ALL parameters from the URL (including tran_id and val_id)
      const params = Object.fromEntries(searchParams.entries());
      
      // Clean up val_id if it comes with brackets/quotes (common SSLCommerz issue)
      if (params.val_id && typeof params.val_id === 'string') {
        params.val_id = params.val_id.replace(/[\[\]'"]/g, '');
      }

      try {
        console.group("🔐 PAYMENT VERIFICATION DEBUG");
        console.log("📡 Sending Params to Backend:", params);

        // 3. Send verification data to backend
        const res = await api.post('/order/orders/verify_payment/', params);

        console.log("📩 Backend Response:", res.data);

        if (res.data.status === 'success') {
          console.log("✅ VERIFICATION SUCCESS: Backend accepted the payment.");
          // ✅ Success!
          await clearCart();
          localStorage.removeItem('pending_order_id');
          setStatus('success');
        } else {
          console.error("❌ VERIFICATION FAILED: Backend rejected the payment.");
          // ❌ Failure
          setStatus('failed');
          setErrorMessage(res.data.message || "The transaction was declined or failed.");
        }
        console.groupEnd();

      } catch (error: any) {
        console.group("🔐 PAYMENT VERIFICATION DEBUG");
        console.error("🔥 API Error:", error);
        console.groupEnd();

        setStatus('failed');
        setErrorMessage(error.response?.data?.message || "Failed to contact the verification server.");
      } finally {
        setLoading(false);
      }
    };

    // 4. Trigger logic only if we have relevant params
    if (searchParams.has('tran_id') || searchParams.has('val_id') || searchParams.has('invoice_number')) {
      verifyPayment();
    } else {
      // If user just navigates here manually without params
      if (!hasVerified.current) {
        setLoading(false);
        setStatus('failed');
        setErrorMessage("No valid payment information found in the URL.");
      }
    }
  }, [searchParams, clearCart]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-2xl text-center relative overflow-hidden">
        
        {/* ⏳ LOADING STATE */}
        {loading && (
          <div className="flex flex-col items-center animate-in fade-in duration-500">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6 relative">
              <Loader2 className="animate-spin text-primary absolute" size={40} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter mb-2">
              Verifying Payment...
            </h2>
            <p className="text-slate-500 text-sm font-medium">
              Please do not close this window. We are confirming your transaction with the bank.
            </p>
          </div>
        )}

        {/* ✅ SUCCESS STATE */}
        {!loading && status === 'success' && (
          <div className="flex flex-col items-center animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="text-emerald-500" size={48} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter mb-2">
              Payment Successful!
            </h2>
            <p className="text-slate-500 text-sm font-medium mb-8">
              Welcome aboard. Your transaction was completed and your content is now unlocked.
            </p>
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-500/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              Go to Dashboard <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* ❌ FAILED STATE */}
        {!loading && status === 'failed' && (
          <div className="flex flex-col items-center animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
              <XCircle className="text-red-500" size={48} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter mb-2">
              Verification Failed
            </h2>
            <p className="text-slate-500 text-sm font-medium mb-8">
              {errorMessage}
            </p>
            <div className="flex flex-col w-full gap-3">
              <button 
                onClick={() => window.location.reload()}
                className="w-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCcw size={16} /> Try Verifying Again
              </button>
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-primary text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                Return to Checkout <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default PaymentVerification;