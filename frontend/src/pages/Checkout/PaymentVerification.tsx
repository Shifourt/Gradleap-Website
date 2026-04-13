import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { Loader2, CheckCircle2, XCircle, ArrowRight, RefreshCcw, LogIn, Mail } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import api from '../../api/axios';
import { storage, STORAGE_KEYS } from '../../utils/storage';
import { fbEvent } from '../../utils/pixel';

const PaymentVerification: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<'success' | 'failed' | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isAuthError, setIsAuthError] = useState(false);
  const [isGuest, setIsGuest] = useState(false);

  const hasVerified = useRef(false);
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    const verifyPayment = async () => {
      if (hasVerified.current) return;
      hasVerified.current = true;

      const urlStatus = searchParams.get('status')?.toUpperCase();
      const urlError = searchParams.get('error');

      // 1. Fail fast if Gateway says FAILED
      if (urlStatus === 'FAILED' || urlStatus === 'CANCELLED' || urlError) {
        setStatus('failed');
        setErrorMessage("Payment was cancelled or failed at the gateway.");
        setLoading(false);
        return;
      }

      const params = Object.fromEntries(searchParams.entries());
      if (params.val_id && typeof params.val_id === 'string') {
        params.val_id = params.val_id.replace(/[\[\]'"]/g, '');
      }

      // 1. Identify if it is Paystation (Starts with PS-)
      // Paystation uses invoice_number as the unique ID on callback
      const invoiceNumber = params.invoice_number;
      if (invoiceNumber && invoiceNumber.startsWith('PS-')) {
        params.tran_id = invoiceNumber;
      }

      const isPaystation = params.tran_id?.startsWith('PS-');

      // 2. If it is NOT Paystation, and MISSING val_id -> Block it (It's a broken SSLCommerz attempt)
      if (!isPaystation && !params.val_id) {
        console.warn("🔒 Security Block: Non-Paystation transaction missing val_id");
        setStatus('failed');
        setErrorMessage("Security Check Failed: No Validation ID.");
        setLoading(false);
        return;
      }

      // 3. If it IS Paystation, we have to trust the backend (for now)

      try {
        console.group("🔐 PAYMENT VERIFICATION DEBUG");
        console.log("📡 Sending Params:", params);

        const res = await api.post('/order/orders/verify_payment/', params) as any;
        console.log("📩 Backend Response Unpacked:", res);

        if (res.status === 'success') {
          // ⚡️ Meta Pixel: Purchase
          // Fail-safe to prevent double counting on page refresh
          const finalTranId = String(res.tran_id || params.tran_id || params.invoice_number || "unknown");
          const finalValue = Number(res.amount || params.amount || 0);
          const purchaseTrackedKey = `tracked_purchase_${finalTranId}`;
          
          if (!sessionStorage.getItem(purchaseTrackedKey) && finalTranId !== "unknown") {
            fbEvent('Purchase', {
              value: finalValue,
              currency: 'BDT',
              content_ids: res.order_items?.map((item: any) => item.item_details?.slug || String(item.id)),
              content_type: 'product',
              transaction_id: finalTranId,
              is_background_fulfilled: true
            }, finalTranId);
            sessionStorage.setItem(purchaseTrackedKey, 'true');
            console.log(`🚀 Meta Pixel: SUCCESS - Fired Purchase for Order ${finalTranId} @ ৳${finalValue}`);
          }

          await clearCart();
          storage.remove(STORAGE_KEYS.PENDING_ORDER_ID);
          setIsGuest(!!res.is_guest);
          setStatus('success');

          // 🛠️ ULTIMATE CLEANUP: Completely replace the history entry with a clean URL
          window.history.replaceState(null, '', '/order-verify?status=success');

        } else {
          // ⚠️ Meta Pixel: PaymentFailure (Gateway/Validation Error)
          fbEvent('PaymentFailure', {
            error_message: res.message || "Transaction declined",
            transaction_id: String(params.tran_id || params.invoice_number || "unknown")
          });

          setStatus('failed');
          setErrorMessage(res.message || "The transaction was declined.");
          // 🛠️ ULTIMATE CLEANUP: Completely replace the history entry with a clean URL
          window.history.replaceState(null, '', '/order-verify?status=failed');
        }
        console.groupEnd();

      } catch (error: any) {
        console.error("🔥 Verification Error:", error);

        // ⚠️ Meta Pixel: PaymentFailure (Server/Critical Error)
        fbEvent('PaymentFailure', {
          error_message: error.response?.data?.message || error.message || "Verification server error",
          transaction_id: String(params.tran_id || params.invoice_number || "unknown")
        });

        setStatus('failed');

        // 🛠️ ULTIMATE CLEANUP: Completely replace the history entry with a clean URL
        window.history.replaceState(null, '', '/order-verify?status=failed');

        if (error.response?.status === 401) {
          setIsAuthError(true);
          setErrorMessage("Session expired. Please log in to finish.");
        } else {
          setErrorMessage(error.response?.data?.message || "Verification server error.");
        }
      } finally {
        setLoading(false);
      }
    };

    if (searchParams.has('tran_id') || searchParams.has('val_id') || searchParams.has('invoice_number')) {
      verifyPayment();
    } else {
      if (!hasVerified.current) {
        setLoading(false);
        setStatus('failed');
        setErrorMessage("No valid payment information found.");
      }
    }
  }, [searchParams, clearCart]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-2xl text-center relative overflow-hidden">

        {loading && (
          <div className="flex flex-col items-center">
            <Loader2 className="animate-spin text-primary mb-6" size={40} />
            <h2 className="text-2xl font-black dark:text-white mb-2">Verifying Payment...</h2>
            <p className="text-slate-500 text-sm">Do not close this window.</p>
          </div>
        )}

        {!loading && status === 'success' && (
          <div className="flex flex-col items-center animate-in zoom-in-95">
            <CheckCircle2 className="text-emerald-500 mb-6" size={48} />
            <h2 className="text-3xl font-black dark:text-white mb-2">Payment Successful!</h2>

            {isGuest ? (
              <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 p-6 rounded-3xl mt-4 text-left">
                <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400 font-bold mb-2">
                  <Mail size={18} />
                  <span>Account Created</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                  We've sent an email to your inbox with your **temporary password**.
                  Please check your mail (and spam folder) to log in and access your content.
                </p>
              </div>
            ) : (
              <p className="text-slate-500 text-sm font-medium mb-4">Your order has been processed successfully.</p>
            )}

            <button onClick={() => navigate(isGuest ? '/login' : '/dashboard')} className="w-full mt-8 bg-emerald-500 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 hover:bg-slate-900 transition-all">
              {isGuest ? 'Proceed to Login' : 'Go to Dashboard'} <ArrowRight size={16} />
            </button>
          </div>
        )}

        {!loading && status === 'failed' && (
          <div className="flex flex-col items-center animate-in zoom-in-95">
            <XCircle className="text-red-500 mb-6" size={48} />
            <h2 className="text-3xl font-black dark:text-white mb-2">Verification Failed</h2>
            <p className="text-slate-500 text-sm font-medium mb-8">{errorMessage}</p>

            <div className="flex flex-col w-full gap-3">
              {isAuthError ? (
                <button
                  onClick={() => navigate('/login', { state: { from: location.pathname + location.search } })}
                  className="w-full bg-primary text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all flex items-center justify-center gap-2"
                >
                  <LogIn size={16} /> Log In & Retry
                </button>
              ) : (
                <button
                  onClick={() => window.location.reload()}
                  className="w-full bg-slate-100 dark:bg-slate-800 dark:text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  <RefreshCcw size={16} /> Retry Verification
                </button>
              )}

              <button onClick={() => navigate('/checkout')} className="w-full bg-slate-100 dark:bg-slate-800 dark:text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest">
                Return to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentVerification;