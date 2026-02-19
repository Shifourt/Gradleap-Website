import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { 
  ShoppingBag, Trash2, CreditCard, MapPin, Phone, Building2, 
  Mailbox, Globe, Radio, PlayCircle, Book 
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../components/NotificationContext";
import { useCartStore } from "../store/useCartStore";
import { SmartImage } from "../components/SmartImage";
import api from "../api/axios";

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { showNotification } = useNotification();
  
  // ✅ ADDED clearCart here so we can use it in the recovery check
  const { cart, removeFromCart, getTotal, clearCart } = useCartStore();
  
  // Dynamic Shipping States
  const [userPhone, setUserPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postcode, setPostcode] = useState("");
  const [country, setCountry] = useState("Bangladesh");
  const [isProcessing, setIsProcessing] = useState(false);

  // Payment Gateway State
  const [selectedGateway, setSelectedGateway] = useState<'paystation' | 'sslcommerz'>('paystation');

  // 🛡️ THE ABANDONMENT RECOVERY CHECK
  useEffect(() => {
    const checkAbandonedOrder = async () => {
      const pendingId = localStorage.getItem('pending_order_id');
      if (!pendingId) return;

      try {
        console.log(`🔍 [Checkout] Found pending order ${pendingId}, checking status...`);
        // Ping your backend to get the status of this specific order
        const res = await api.get(`/order/orders/${pendingId}/`); 
        
        // Check for common success statuses (adjust if your backend uses a different exact string)
        if (res.data.status === 'PAID' || res.data.payment_status === 'SUCCESS' || res.data.payment_status === 'Paid') {
          showNotification("We detected your previous payment was successful!", "success");
          await clearCart();
          localStorage.removeItem('pending_order_id');
          navigate('/dashboard');
        } else {
          // If it's still pending or failed, just clear the local storage 
          // so they can safely attempt a fresh checkout without duplicate data.
          console.log("⚠️ [Checkout] Previous order was not paid. Clearing local state.");
          localStorage.removeItem('pending_order_id');
        }
      } catch (error) {
        console.error("❌ Failed to verify abandoned order:", error);
        localStorage.removeItem('pending_order_id'); // Clean up on error just to be safe
      }
    };

    if (isAuthenticated) {
      checkAbandonedOrder();
    }
  }, [isAuthenticated, navigate, showNotification, clearCart]);

  const pricing = useMemo(() => {
    const subtotal = getTotal();
    const fee = subtotal * 0.05; // 5% Processing fee
    const total = subtotal + fee;
    return { subtotal, fee, total };
  }, [cart, getTotal]);

  // Group items by type for the divided sections
  const groupedCart = useMemo(() => {
    return [
      {
        id: 'live',
        title: 'Live Batches',
        icon: <Radio size={18} className="text-red-500" />,
        items: cart.filter(item => item.item_type === 'BATCH')
      },
      {
        id: 'recorded',
        title: 'Recorded Courses',
        icon: <PlayCircle size={18} className="text-blue-500" />,
        items: cart.filter(item => item.item_type === 'COURSE')
      },
      {
        id: 'books',
        title: 'E-Books',
        icon: <Book size={18} className="text-green-500" />,
        items: cart.filter(item => item.item_type === 'BOOK')
      },
      {
        id: 'others',
        title: 'Other Items',
        icon: <ShoppingBag size={18} className="text-slate-500" />,
        items: cart.filter(item => !['BATCH', 'COURSE', 'BOOK'].includes(item.item_type))
      }
    ].filter(group => group.items.length > 0);
  }, [cart]);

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

  const handlePayment = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { redirectTo: `/checkout` } });
      return;
    }

    if (!userPhone || !address || !city || !postcode || !country) {
      showNotification("Please fill in all shipping details.", "error");
      return;
    }

    setIsProcessing(true);
    try {
      const orderPayload = {
        shipping_name: user?.name || user?.username || "Customer",
        shipping_address: address,
        shipping_city: city,
        shipping_postcode: postcode,
        shipping_country: country,
        shipping_phone: userPhone,
        payment_method: selectedGateway 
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

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
            Finalize <span className="text-primary">Order.</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* CART ITEMS */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 md:p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
                <ShoppingBag size={16} /> Order Summary
              </h3>

              {/* RENDER DIVIDED SECTIONS */}
              <div className="space-y-8">
                {groupedCart.map((group, groupIndex) => (
                  <div key={group.id} className={`${groupIndex !== 0 ? 'pt-8 border-t border-slate-100 dark:border-slate-800' : ''}`}>
                    <div className="flex items-center gap-2 mb-6">
                      {group.icon}
                      <h4 className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                        {group.title}
                      </h4>
                      <div className="ml-2 bg-slate-100 dark:bg-slate-800 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {group.items.length}
                      </div>
                    </div>

                    <div className="space-y-6">
                      {group.items.map((item) => {
                        const displayTitle = item.item_type === 'BATCH' 
                          ? `${item.item_details?.course_title || 'Live Course'} - ${item.item_details?.batch_name || ''}`
                          : item.item_details?.title || "Untitled Item";
                        
                        const displayPrice = item.item_details?.final_price 
                          ?? item.item_details?.discounted_price 
                          ?? item.item_details?.price 
                          ?? '0.00';

                        return (
                          <div key={`${item.item_type}-${item.id}`} className="flex gap-4 md:gap-6 bg-slate-50/50 dark:bg-slate-800/20 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/50 transition-all hover:border-primary/20 hover:bg-white dark:hover:bg-slate-900">
                            <SmartImage 
                              src={item.item_details?.thumbnail || item.item_details?.image} 
                              alt="" 
                              className="w-16 h-20 md:w-20 md:h-24 object-cover rounded-xl shadow-sm" 
                            />
                            <div className="flex-1 flex flex-col justify-center">
                              <div className="flex justify-between items-start gap-4">
                                <h4 className="font-bold text-slate-900 dark:text-white leading-tight">
                                  {displayTitle}
                                </h4>
                                <button 
                                  onClick={() => removeFromCart(item.id)} 
                                  className="text-slate-300 hover:text-red-500 transition-colors mt-1 p-1"
                                  title="Remove from cart"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                              <p className="text-primary font-black mt-3">৳{displayPrice}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SHIPPING & PAYMENT */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border-2 border-primary/20 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-black tracking-tight text-xl">
                  <CreditCard className="text-primary" /> Checkout
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-primary">৳{pricing.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="group">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                    <Phone size={12}/> Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="017XXXXXXXX"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
                  />
                </div>

                <div className="group">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                    <MapPin size={12}/> Street Address
                  </label>
                  <input
                    type="text"
                    placeholder="House, Road, Area"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="group">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                      <Building2 size={12}/> City
                    </label>
                    <input
                      type="text"
                      placeholder="City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
                    />
                  </div>

                  <div className="group">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                      <Mailbox size={12}/> Postcode
                    </label>
                    <input
                      type="text"
                      placeholder="Postcode"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
                    />
                  </div>
                </div>

                <div className="group">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                    <Globe size={12}/> Country
                  </label>
                  <input
                    type="text"
                    placeholder="Country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
                  />
                </div>
                
                {/* --- PAYMENT GATEWAY SELECTION --- */}
                <div className="mt-8 mb-6">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest mb-4">
                    Select Payment Method
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label 
                      className={`
                        relative flex items-center p-4 cursor-pointer rounded-2xl border-2 transition-all duration-200
                        ${selectedGateway === 'paystation' 
                          ? 'border-primary bg-primary/5' 
                          : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-primary/30'}
                      `}
                    >
                      <input 
                        type="radio" 
                        name="payment_gateway" 
                        value="paystation" 
                        checked={selectedGateway === 'paystation'} 
                        onChange={(e) => setSelectedGateway(e.target.value as 'paystation' | 'sslcommerz')}
                        className="sr-only" 
                      />
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3
                        ${selectedGateway === 'paystation' ? 'border-primary' : 'border-slate-300 dark:border-slate-600'}`}
                      >
                        {selectedGateway === 'paystation' && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">Paystation</span>
                    </label>

                    <label 
                      className={`
                        relative flex items-center p-4 cursor-pointer rounded-2xl border-2 transition-all duration-200
                        ${selectedGateway === 'sslcommerz' 
                          ? 'border-primary bg-primary/5' 
                          : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-primary/30'}
                      `}
                    >
                      <input 
                        type="radio" 
                        name="payment_gateway" 
                        value="sslcommerz" 
                        checked={selectedGateway === 'sslcommerz'} 
                        onChange={(e) => setSelectedGateway(e.target.value as 'paystation' | 'sslcommerz')}
                        className="sr-only" 
                      />
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3
                        ${selectedGateway === 'sslcommerz' ? 'border-primary' : 'border-slate-300 dark:border-slate-600'}`}
                      >
                        {selectedGateway === 'sslcommerz' && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">SSLCommerz</span>
                    </label>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    disabled={isProcessing}
                    onClick={handlePayment}
                    className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-slate-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isProcessing 
                      ? "Redirecting..." 
                      : `Proceed to ${selectedGateway === 'sslcommerz' ? 'SSLCommerz' : 'Paystation'}`
                    } 
                    <CreditCard size={18} />
                  </button>
                  <p className="text-[9px] text-center text-slate-400 mt-4 uppercase font-bold">Secure SSL Encrypted Transaction</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;