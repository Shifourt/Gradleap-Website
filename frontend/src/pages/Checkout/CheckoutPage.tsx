import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShoppingBag, Radio, PlayCircle, Book } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useNotification } from "../../components/NotificationContext";
import { useCartStore } from "../../store/useCartStore";
import api from "../../api/axios";
import { storage, STORAGE_KEYS } from "../../utils/storage";

import CheckoutOrderSummary from "../../components/checkout/CheckoutOrderSummary";
import CheckoutForm from "../../components/checkout/CheckoutForm";

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { showNotification } = useNotification();
  const { cart, removeFromCart, getTotal, clearCart } = useCartStore();

  const [isProcessing, setIsProcessing] = useState(false);

  // Recovery logic for abandoned orders
  useEffect(() => {
    const checkAbandonedOrder = async () => {
      const pendingId = storage.get(STORAGE_KEYS.PENDING_ORDER_ID);
      if (!pendingId) return;

      try {
        const res = await api.get(`/order/orders/${pendingId}/`);

        if (res.data.status === 'PAID' || res.data.payment_status === 'SUCCESS' || res.data.payment_status === 'Paid') {
          showNotification("We detected your previous payment was successful!", "success");
          await clearCart();
          storage.remove(STORAGE_KEYS.PENDING_ORDER_ID);
          navigate('/dashboard');
        } else {
          storage.remove(STORAGE_KEYS.PENDING_ORDER_ID);
        }
      } catch (error) {
        storage.remove(STORAGE_KEYS.PENDING_ORDER_ID);
      }
    };

    if (isAuthenticated) {
      checkAbandonedOrder();
    }
  }, [isAuthenticated, navigate, showNotification, clearCart]);

  const pricing = useMemo(() => {
    const subtotal = getTotal();
    return { subtotal, fee: 0, total: subtotal };
  }, [cart, getTotal]);

  const groupedCart = useMemo(() => {
    return [
      { id: 'live', title: 'Live Batches', icon: <Radio size={18} className="text-red-500" />, items: cart.filter(item => item.item_type === 'BATCH') },
      { id: 'recorded', title: 'Recorded Courses', icon: <PlayCircle size={18} className="text-blue-500" />, items: cart.filter(item => item.item_type === 'COURSE') },
      { id: 'books', title: 'E-Books', icon: <Book size={18} className="text-green-500" />, items: cart.filter(item => item.item_type === 'BOOK') },
      { id: 'others', title: 'Other Items', icon: <ShoppingBag size={18} className="text-slate-500" />, items: cart.filter(item => !['BATCH', 'COURSE', 'BOOK'].includes(item.item_type)) }
    ].filter(group => group.items.length > 0);
  }, [cart]);

  const handlePayment = async (formData: any) => {
    if (!isAuthenticated) {
      navigate("/login", { state: { redirectTo: `/checkout` } });
      return;
    }

    if (!formData.userPhone || !formData.address || !formData.city || !formData.postcode || !formData.country) {
      showNotification("Please fill in all shipping details.", "error");
      return;
    }

    setIsProcessing(true);
    try {
      const orderPayload = {
        shipping_name: user?.name || user?.username || "Customer",
        shipping_address: formData.address,
        shipping_city: formData.city,
        shipping_postcode: formData.postcode,
        shipping_country: formData.country,
        shipping_phone: formData.userPhone,
        payment_method: 'paystation' // ✅ Forced paystation internally
        // payment_method: formData.selectedGateway // (Commented out)
      };

      const res = await api.post('/order/orders/checkout/', orderPayload);

      const paymentInfo = res.data.payment_info || {};
      const redirectUrl = paymentInfo.GatewayPageURL || paymentInfo.payment_url;

      if (redirectUrl) {
        if (res.data.id) {
          storage.set(STORAGE_KEYS.PENDING_ORDER_ID, res.data.id.toString());
        }
        window.location.href = redirectUrl;
      } else {
        showNotification("Checkout initialized, but no redirect link was found.", "error");
      }
    } catch (error: any) {
      showNotification(error.response?.data?.message || "Checkout failed", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-6">
        <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-400 mb-6">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Your cart is empty</h2>
        <Link to="/" className="bg-primary text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
            Finalize <span className="text-primary">Order.</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <CheckoutOrderSummary
              groupedCart={groupedCart}
              removeFromCart={removeFromCart}
            />
          </div>
          <div className="lg:col-span-5 sticky top-28">
            <CheckoutForm
              pricing={pricing}
              isProcessing={isProcessing}
              onSubmit={handlePayment}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;