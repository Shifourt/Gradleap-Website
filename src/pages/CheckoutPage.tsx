import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Copy, ArrowRight, Loader2, BookOpen, Video } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getCourses } from "../api/courseService";
import { ebookService } from "../api/ebookService"; // Your new service
import Bikash from '../assets/bikash.png';
import api from "../api/axios";
import { useNotification } from "../components/NotificationContext";

type ProductType = "ebook" | "recorded" | "live";

interface Product {
  id: number;
  title: string;
  price: string;
  discounted_price: string;
  thumbnail: string;
  short_description?: string;
  course_type?: string;
}

const CheckoutPage: React.FC = () => {
  const { type, slug } = useParams<{ type: ProductType; slug: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, enrollInProduct } = useAuth();
  const { showNotification } = useNotification();
  
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [trxId, setTrxId] = useState("");
  const [userPhone, setUserPhone] = useState("");


  useEffect(() => {
    const fetchData = async () => {
      if (!slug) return;
      setLoading(true);
      try {
        if (type === "ebook") {
          // Normalize slug for API call (if needed)
          const ebook = await ebookService.getEbookBySlug(slug);
          
          // MAP EBOOK DATA: Your API likely returns 'thumbnail_url' or 'image'
          // We normalize it here so the UI 'product' object always has 'thumbnail'
          setProduct({
            ...ebook,
            thumbnail: ebook.thumbnail_url || ebook.image || ebook.thumbnail,
            // Ensure price is treated as string for the useMemo parseFloat
            price: ebook.price?.toString(),
            discounted_price: ebook.discounted_price?.toString() || ebook.price?.toString()
          });
        } else {
          const courses = await getCourses();
          // Flexible slug matching (handles _ vs -)
          const normalizedSlug = slug.toLowerCase().replace(/_/g, '-');
          const found = courses.find((c: any) => 
            c.slug.toLowerCase().replace(/_/g, '-') === normalizedSlug
          );

          if (found) {
            setProduct({
              ...found,
              // Map course thumbnail_url to thumbnail if necessary
              thumbnail: found.thumbnail_url || found.thumbnail
            });
          } else {
            setProduct(null);
          }
        }
      } catch (error) {
        console.error("Checkout fetch error:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [type, slug]);

  const pricing = useMemo(() => {
    if (!product) return { subtotal: 0, tax: 0, total: 0 };
    const subtotal = parseFloat(product.discounted_price || product.price);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }, [product]);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950">
      <Loader2 className="animate-spin text-primary mb-4" size={40} />
      <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Initializing Secure Gateway...</p>
    </div>
  );

  if (!product) return <div className="min-h-screen flex items-center justify-center dark:text-white font-bold">Product not found.</div>;
  const handlePayment = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { redirectTo: `/checkout/${type}/${slug}` } });
      return;
    }

    if (!trxId || !userPhone) {
      showNotification("Please enter both bKash Number and TrxID.", "error");
      return;
    }

    try {
      if (product) {
        enrollInProduct(product.id, type as string);
        
        showNotification("Enrollment Successful! Welcome to the course.", "success");
        
        // Delay navigation slightly so user can see the success toast
        setTimeout(() => navigate("/dashboard"), 1500);
      }
    } catch (error) {
      showNotification("Payment verification failed. Please check TrxID.", "error");
    }
  };

/*   const handlePayment = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { redirectTo: `/checkout/${type}/${slug}` } });
      return;
    }

    if (!trxId || !userPhone) {
      showNotification("Please enter both bKash Number and TrxID.");
      return;
    }

    setLoading(true);

    try {
      // 1. Send data to your backend
      // Adjust the URL to your real API endpoint
      const response = await api.post('/payments/verify-request/', {
        product_id: product.id,
        product_type: type,
        bkash_number: userPhone,
        trx_id: trxId,
        amount_paid: pricing.total,
      });

      if (response.status === 201 || response.status === 200) {
        showNotification("Payment details submitted! Please wait while our team verifies your transaction (usually takes 1-6 hours).");
        navigate("/dashboard"); 
      }
    } catch (error: any) {
      console.error("Payment submission error:", error);
      showNotification(error.response?.data?.message || "Failed to submit payment request.");
    } finally {
      setLoading(false);
    }
  }; */

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Checkout</h1>
            <p className="text-slate-500 font-medium">Invest in your next big skill.</p>
          </div>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
             {type === 'ebook' ? <BookOpen size={16} className="text-primary"/> : <Video size={16} className="text-primary"/>}
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{type}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* --- SUMMARY --- */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm"
            >
              {/* Product Info Section */}
              <div className="flex flex-col md:flex-row gap-8 pb-8 border-b border-slate-100 dark:border-slate-800">
                <img src={product.thumbnail} alt="" className="w-32 h-44 object-cover rounded-2xl shadow-2xl" />
                <div className="flex-1">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2 leading-tight">{product.title}</h3>
                  <p className="text-slate-500 text-sm font-medium mb-6 line-clamp-2">{product.short_description}</p>
                  <div className="flex items-center gap-4">
                    <div className="text-xs font-bold text-slate-400 uppercase">Unit Price: <span className="text-slate-900 dark:text-white">${parseFloat(product.price).toFixed(2)}</span></div>
                  </div>
                </div>
              </div>

              {/* Pricing Breakdown */}
              <div className="mt-8 space-y-4">
                <div className="flex justify-between text-sm font-bold text-slate-500">
                  <span>Subtotal</span>
                  <span className="text-slate-900 dark:text-white">৳{pricing.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-500">
                  <span>Processing Fee (5%)</span>
                  <span className="text-slate-900 dark:text-white">৳{pricing.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-xl font-black text-slate-900 dark:text-white">Grand Total</span>
                  <div className="text-right">
                    <span className="text-3xl font-black text-primary tracking-tighter">৳{pricing.total.toFixed(2)}</span>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Approx. {pricing.total} BDT</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* --- NEW TRUST FOOTER SECTION --- */}
            <div className="space-y-6">
              {/* Secure Badge */}
              <div className="p-6 bg-slate-900 dark:bg-white rounded-[2rem] flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shrink-0">
                  <Lock size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-white dark:text-slate-900 uppercase tracking-widest">Secure Enrollment</h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium leading-relaxed">
                    Access will be added to your account instantly after payment verification.
                  </p>
                </div>
              </div>

              {/* Policy Links: Styled as a clean Footer Row */}
              <div className="px-6 flex flex-wrap items-center justify-center md:justify-start gap-y-3">
                {[
                  { label: "Cancellation & Refund", to: "/Refund-Policy" },
                  { label: "Privacy Policy", to: "/privacy" },
                  { label: "Terms & Conditions", to: "/terms" },
                ].map((policy, idx) => (
                  <React.Fragment key={policy.label}>
                    <Link
                      to={policy.to}
                      className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors duration-300"
                    >
                      {policy.label}
                    </Link>
                    {idx !== 2 && (
                      <span className="mx-4 w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* --- PAYMENT --- */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-10 border-2 border-primary/20 shadow-2xl"
            >
              <img src={Bikash} alt="bKash" className="h-10 mb-8" />
              
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-6 mb-8 border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Payment Method: Send Money</p>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-500">Personal Number:</span>
                        <div className="flex items-center gap-2">
                            <b className="text-slate-900 dark:text-white"></b>
                            <button onClick={() => {navigator.clipboard.writeText(""); showNotification("Copied!")}} className="text-primary p-1 hover:bg-primary/10 rounded-md transition-all"><Copy size={14}/></button>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-500">Payable BDT:</span>
                        <b className="text-slate-900 dark:text-white">৳{pricing.total}</b>
                    </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2 mb-2 block">Your bKash Number</label>
                  <input
                    type="text"
                    placeholder="01XXXXXXXXX"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 px-6 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2 mb-2 block">Transaction ID (TrxID)</label>
                  <input
                    type="text"
                    placeholder="Enter TrxID"
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 px-6 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all uppercase"
                  />
                </div>

                <button
                  onClick={handlePayment}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/30 hover:bg-slate-900 transition-all flex items-center justify-center gap-2"
                >
                  Verify Payment <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;