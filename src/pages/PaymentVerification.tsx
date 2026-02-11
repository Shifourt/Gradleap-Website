import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, CheckCircle2, XCircle, ArrowRight, RefreshCcw } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import api from '../api/axios';

const PaymentVerification: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams(); // To catch any URL parameters from the gateway
  
  const [verificationStatus, setVerificationStatus] = useState<'loading' | 'success' | 'failed'>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    const verifyTransaction = async () => {
      // 1. Get the order ID we saved right before sending them to the gateway
      const pendingOrderId = localStorage.getItem('pending_order_id');
      
      if (!pendingOrderId) {
        setVerificationStatus('failed');
        setErrorMessage("No pending order found in your browser session.");
        return;
      }

      try {
        /* ⚠️ BACKEND DEV INTEGRATION POINT ⚠️
          Change this URL to whatever the backend developer provides.
          Example: await api.post('/payment-verify/', { order_id: pendingOrderId });
          Or using the previous documentation: await api.get(`/order/orders/${pendingOrderId}/`);
        */
        const res = await api.get(`/order/orders/${pendingOrderId}/`);
        
        // Let's assume the backend returns the order with a status of 'COMPLETED'
        if (res.data.status === 'COMPLETED' || res.data.payment_info?.status === 'success') {
          // ✅ Payment Success! Wipe the cart and clean up local storage
          await clearCart();
          localStorage.removeItem('pending_order_id');
          setVerificationStatus('success');
        } else if (res.data.status === 'FAILED' || res.data.status === 'CANCELLED') {
          // ❌ Payment Failed or Cancelled
          setVerificationStatus('failed');
          setErrorMessage("The transaction was declined or cancelled.");
        } else {
          // ⏳ Still Pending (Sometimes gateways take a few seconds to ping the server)
          // You could implement a retry loop here, but for now we will mark it failed or ask them to refresh.
          setVerificationStatus('failed');
          setErrorMessage("Payment is still processing. Please check your dashboard in a few minutes.");
        }

      } catch (error: any) {
        console.error("Verification Error:", error);
        setVerificationStatus('failed');
        setErrorMessage(error.response?.data?.message || "Failed to contact the verification server.");
      }
    };

    // Small timeout to ensure the backend webhook had time to process the payment
    const timer = setTimeout(() => {
      verifyTransaction();
    }, 1500);

    return () => clearTimeout(timer);
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-2xl text-center relative overflow-hidden">
        
        {/* LOADING STATE */}
        {verificationStatus === 'loading' && (
          <div className="flex flex-col items-center animate-in fade-in duration-500">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6 relative">
              <Loader2 className="animate-spin text-primary absolute" size={40} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter mb-2">
              Verifying Payment...
            </h2>
            <p className="text-slate-500 text-sm font-medium">
              Please do not close this window or click back. We are confirming your transaction with the gateway.
            </p>
          </div>
        )}

        {/* SUCCESS STATE */}
        {verificationStatus === 'success' && (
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

        {/* FAILED STATE */}
        {verificationStatus === 'failed' && (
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