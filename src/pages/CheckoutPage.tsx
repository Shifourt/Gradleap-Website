import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Smartphone, CheckCircle2, Copy, AlertCircle, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { MOCK_EBOOKS, MOCK_COURSES } from "../utils/constants";
import Bikash from '../assets/bikash.png';

type ProductType = "ebook" | "recorded" | "live";

interface Product {
  title: string;
  price: number;
  image: string;
  description?: string;
}

const CheckoutPage: React.FC = () => {
  const { type, slug } = useParams<{ type: ProductType; slug: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useAuth();
  
  const [trxId, setTrxId] = useState("");
  const [userPhone, setUserPhone] = useState("");

  const product: Product | null = useMemo(() => {
    if (!type || !slug) return null;
    if (type === "ebook") return MOCK_EBOOKS.find(e => e.slug === slug) || null;
    if (type === "recorded") return MOCK_COURSES.find(c => c.slug === slug && !c.isLive) || null;
    if (type === "live") return MOCK_COURSES.find(c => c.slug === slug && c.isLive) || null;
    return null;
  }, [type, slug]);

  if (!product) return <div className="min-h-screen flex items-center justify-center text-slate-500">Product not found</div>;

  const tax = product.price * 0.05;
  const total = product.price + tax;

  const handlePayment = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { redirectTo: `/checkout/${type}/${slug}` } });
      return;
    }
    if (!trxId || !userPhone) {
      alert("Please provide your bKash number and Transaction ID.");
      return;
    }
    alert("Payment submitted for verification. You will gain access shortly!");
    navigate("/");
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Number copied!");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* --- Header --- */}
        <div className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Checkout</h1>
          <p className="text-slate-500 font-medium">Complete your enrollment via bKash Secure Payment.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* --- Left: Order Summary (Spans 7) --- */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm"
            >
              <h2 className="text-lg font-black text-slate-900 dark:text-white mb-8 uppercase tracking-widest">Order Summary</h2>
              
              <div className="flex flex-col sm:flex-row gap-8 pb-8 border-b border-slate-50 dark:border-slate-800">
                <img src={product.image} alt={product.title} className="w-32 h-40 object-cover rounded-2xl shadow-lg" />
                <div className="flex-1">
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2 block">{type}</span>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight mb-2">{product.title}</h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">
                    {product.description || "Full lifetime access to digital materials and certification."}
                  </p>
                </div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">${product.price}</div>
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex justify-between text-slate-500 font-medium">
                  <span>Subtotal</span>
                  <span className="text-slate-900 dark:text-white font-bold">${product.price}</span>
                </div>
                <div className="flex justify-between text-slate-500 font-medium">
                  <span>Platform Fee (5%)</span>
                  <span className="text-slate-900 dark:text-white font-bold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-slate-50 dark:border-slate-800">
                  <span className="text-xl font-black text-slate-900 dark:text-white">Total Amount</span>
                  <span className="text-3xl font-black text-primary tracking-tighter">${total.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>

            {/* Security Note */}
            <div className="flex items-center gap-3 px-6 py-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Lock size={18} className="text-primary" />
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-tight">
                Your transaction is protected by 256-bit SSL encryption.
              </p>
            </div>
          </div>

          {/* --- Right: bKash Payment (Spans 5) --- */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-10 border-2 border-primary/20 shadow-2xl shadow-primary/5"
            >
              <div className="flex items-center justify-between mb-8">
                <img
                  src={Bikash}
                  alt="GradLeap logo"
                  className="h-10 w-auto select-none transition-opacity hover:opacity-90 block dark:hidden"
                  draggable={false}
                />
                <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-[10px] font-black uppercase tracking-widest">
                  <CheckCircle2 size={12} /> Active
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 mb-8 space-y-4">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Instructions</p>
                <ol className="text-sm text-slate-600 dark:text-slate-300 space-y-3 font-medium">
                  <li className="flex gap-2">
                    <span className="text-primary font-black">1.</span> 
                    Go to your bKash app and choose <span className="font-black text-slate-900 dark:text-white">Send Money</span>
                  </li>
                  <li className="flex gap-2 items-center justify-between">
                    <span><span className="text-primary font-black">2.</span> To: <b>880 17 1114 7978</b></span>
                    <button onClick={() => copyToClipboard("8801711147978")} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors">
                      <Copy size={14} className="text-primary" />
                    </button>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary font-black">3.</span> 
                    Enter Amount: <span className="font-black text-slate-900 dark:text-white">BDT {(total).toFixed(0)}</span>
                  </li>
                </ol>
              </div>

              {/* Inputs */}
              <div className="space-y-5">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2 mb-1 block">Your bKash Number</label>
                  <div className="relative">
                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="text"
                      placeholder="017XXXXXXXX"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-900 dark:text-white font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2 mb-1 block">Transaction ID (TrxID)</label>
                  <input
                    type="text"
                    placeholder="8N7A6D5E..."
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-900 dark:text-white font-bold placeholder:font-medium"
                  />
                  <p className="flex items-center gap-1 mt-2 text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                    <AlertCircle size={12} /> Find this in your bKash SMS or app statement
                  </p>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePayment}
                  className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-primary/20 transition-all mt-4"
                >
                  Verify Payment <ArrowRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;