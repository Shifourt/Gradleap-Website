import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShoppingBag, Radio, PlayCircle, Book } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../components/NotificationContext";
import { useCartStore } from "../store/useCartStore";
import api from "../api/axios";

// Import the new split components
import CheckoutOrderSummary from "../components/checkout/CheckoutOrderSummary";
import CheckoutForm from "../components/checkout/CheckoutForm";

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { showNotification } = useNotification();
  const { cart, removeFromCart, getTotal, clearCart } = useCartStore();
  
  const [isProcessing, setIsProcessing] = useState(false);

  // 🛡️ THE ABANDONMENT RECOVERY CHECK
  useEffect(() => {
    const checkAbandonedOrder = async () => {
      const pendingId = localStorage.getItem('pending_order_id');
      if (!pendingId) return;

      try {
        console.log(`🔍 [Checkout] Found pending order ${pendingId}, checking status...`);
        const res = await api.get(`/order/orders/${pendingId}/`); 
        
        if (res.data.status === 'PAID' || res.data.payment_status === 'SUCCESS' || res.data.payment_status === 'Paid') {
          showNotification("We detected your previous payment was successful!", "success");
          await clearCart();
          localStorage.removeItem('pending_order_id');
          navigate('/dashboard');
        } else {
          console.log("⚠️ [Checkout] Previous order was not paid. Clearing local state.");
          localStorage.removeItem('pending_order_id');
        }
      } catch (error) {
        console.error("❌ Failed to verify abandoned order:", error);
        localStorage.removeItem('pending_order_id');
      }
    };

    if (isAuthenticated) {
      checkAbandonedOrder();
    }
  }, [isAuthenticated, navigate, showNotification, clearCart]);

  const pricing = useMemo(() => {
    const subtotal = getTotal();
    const fee = subtotal * 0.05; // 5% Processing fee
    return { subtotal, fee, total: subtotal + fee };
  }, [cart, getTotal]);

  // Group items by type for the divided sections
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
        payment_method: formData.selectedGateway 
      };

      const res = await api.post('/order/orders/checkout/', orderPayload);

      const paymentInfo = res.data.payment_info || {};
      const redirectUrl = paymentInfo.GatewayPageURL || paymentInfo.payment_url;

      if (redirectUrl) {
        if (res.data.id) {
          localStorage.setItem('pending_order_id', res.data.id.toString());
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

  // --- EMPTY CART STATE ---
  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-6">
        <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-400 mb-6">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 text-center max-w-xs">Browse our catalog to add items.</p>
        <Link to="/" className="bg-primary text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg">
          Browse Products
        </Link>
      </div>
    );
  }

  // --- MAIN CHECKOUT RENDER ---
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