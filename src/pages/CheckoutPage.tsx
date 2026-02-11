import React, { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Copy, ArrowRight, ShoppingBag, Trash2, Box, CreditCard, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Bikash from '../assets/bikash.png';
import { useNotification } from "../components/NotificationContext";
import { useCartStore } from "../store/useCartStore";
import { SmartImage } from "../components/SmartImage";

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, enrollInProduct } = useAuth();
  const { showNotification } = useNotification();
  
  // Get Cart Data
  const { cart, removeFromCart, getTotal, clearCart } = useCartStore();
  
  const [trxId, setTrxId] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const pricing = useMemo(() => {
    const subtotal = getTotal();
    const fee = subtotal * 0.05; // 5% Processing fee
    const total = subtotal + fee;
    return { subtotal, fee, total };
  }, [cart, getTotal]);

  // Redirect if cart is empty
  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-6">
        <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-400 mb-6">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 text-center max-w-xs">Looks like you haven't added any courses or books to your cart yet.</p>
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

    if (!trxId || !userPhone) {
      showNotification("Please enter both bKash Number and TrxID.", "error");
      return;
    }

    setIsProcessing(true);
    try {
      // Loop through all items in cart and enroll
      const enrollmentPromises = cart.map(item => enrollInProduct(item.id, item.product_type));
      await Promise.all(enrollmentPromises);

      showNotification("All items enrolled successfully!", "success");
      clearCart(); // Clean up cart after success
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (error) {
      showNotification("Payment verification failed. Please check TrxID.", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
            Finalize <span className="text-primary">Order.</span>
          </h1>
          <p className="text-slate-500 font-medium mt-2">You are enrolling in {cart.length} items.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- LEFT SIDE: CART ITEMS LIST --- */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 md:p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center gap-2">
                <ShoppingBag size={16} /> Order Summary
              </h3>

              <div className="space-y-6">
                {cart.map((item) => (
                  <motion.div 
                    layout
                    key={`${item.product_type}-${item.id}`}
                    className="flex gap-4 md:gap-6 pb-6 border-b border-slate-50 dark:border-slate-800 last:border-0 group"
                  >
                    <SmartImage src={item.thumbnail} alt="" className="w-20 h-28 md:w-24 md:h-32 object-cover rounded-xl shadow-md" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter ${item.product_type === 'ebook' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                              {item.product_type}
                          </span>
                          <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-1 leading-tight truncate">{item.title}</h4>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id, item.product_type)}
                          className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-xl font-black text-slate-900 dark:text-white">৳{item.discounted_price}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Support Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 bg-blue-500/5 rounded-3xl border border-blue-500/10 flex items-start gap-4">
                    <ShieldCheck className="text-blue-500 shrink-0" size={24} />
                    <div>
                        <h4 className="text-xs font-black uppercase text-blue-600 mb-1">Instant Access</h4>
                        <p className="text-[10px] text-blue-500/80 font-medium">All digital materials are unlocked immediately after manual verification.</p>
                    </div>
                </div>
                <div className="p-6 bg-slate-900 rounded-3xl flex items-start gap-4 text-white">
                    <Lock className="text-primary shrink-0" size={24} />
                    <div>
                        <h4 className="text-xs font-black uppercase text-slate-400 mb-1">Encrypted Payment</h4>
                        <p className="text-[10px] text-slate-500 font-medium">Your transaction is secured with end-to-end encryption.</p>
                    </div>
                </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: PAYMENT FORM (Sticky) --- */}
          <div className="lg:col-span-5 sticky top-28">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-10 border-2 border-primary/20 shadow-2xl relative overflow-hidden"
            >
              {/* bKash Header */}
              <div className="flex items-center justify-between mb-8">
                <img src={Bikash} alt="bKash" className="h-8" />
                <div className="text-right">
                  <span className="text-[10px] font-black uppercase text-slate-400 block tracking-widest">Payable Amount</span>
                  <span className="text-2xl font-black text-primary">৳{pricing.total.toFixed(2)}</span>
                </div>
              </div>
              
              {/* Payment Instructions */}
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-6 mb-8 border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Manual Payment Guide</p>
                <ul className="space-y-3">
                    <li className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 font-medium">1. Method:</span>
                        <span className="font-bold text-slate-900 dark:text-white">Send Money</span>
                    </li>
                    <li className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 font-medium">2. To Number:</span>
                        <div className="flex items-center gap-2">
                            <span className="font-black text-slate-900 dark:text-white">01XXXXXXXXX</span>
                            <button onClick={() => {navigator.clipboard.writeText("01XXXXXXXXX"); showNotification("Copied Number!", "success")}} className="p-1 hover:bg-primary/10 rounded-md text-primary transition-all">
                                <Copy size={14}/>
                            </button>
                        </div>
                    </li>
                </ul>
              </div>

              {/* Input Form */}
              <div className="space-y-6">
                <div className="group">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2 mb-2 block group-focus-within:text-primary transition-colors">Your bKash Number</label>
                  <input
                    type="text"
                    placeholder="01XXXXXXXXX"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 px-6 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
                  />
                </div>

                <div className="group">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2 mb-2 block group-focus-within:text-primary transition-colors">Transaction ID (TrxID)</label>
                  <input
                    type="text"
                    placeholder="8N7X2... (from SMS)"
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 px-6 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary text-slate-900 dark:text-white font-bold transition-all uppercase"
                  />
                </div>

                <div className="pt-4">
                    <div className="flex justify-between text-xs font-bold text-slate-400 mb-2 px-2">
                        <span>Fee included</span>
                        <span>৳{pricing.fee.toFixed(2)}</span>
                    </div>
                    <button
                      disabled={isProcessing}
                      onClick={handlePayment}
                      className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/30 hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
                    >
                      {isProcessing ? "Verifying..." : "Confirm Payment"} 
                      <CreditCard size={18} />
                    </button>
                </div>
              </div>
            </motion.div>
            
            {/* Policies */}
            <div className="mt-8 px-4 flex flex-wrap gap-x-6 gap-y-2 justify-center">
                <Link to="/Refund-Policy" className="text-[9px] font-black uppercase text-slate-400 hover:text-primary transition-colors">Refund Policy</Link>
                <Link to="/terms" className="text-[9px] font-black uppercase text-slate-400 hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;