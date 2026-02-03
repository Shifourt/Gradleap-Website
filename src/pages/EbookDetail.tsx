import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Star, Globe, ShieldCheck, CheckCircle, Share2, Loader2, BookOpen, ShoppingCart, Check } from 'lucide-react';
import { ebookService } from "../api/ebookService";
import { useCartStore } from "../store/useCartStore"; // Added Store
import { motion, AnimatePresence } from 'framer-motion';

const EbookDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [ebook, setEbook] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Zustand Store Actions
  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);
  const setIsOpen = useCartStore((state) => state.setIsOpen);

  // Check if this specific book is already in cart
  const isItemInCart = cart.some((item) => item.slug === slug && item.product_type === 'ebook');

  useEffect(() => { 
    window.scrollTo(0, 0);
    const fetchEbook = async () => {
      try {
        setLoading(true);
        const data = await ebookService.getAllEbooks();
        const target = data.find((item: any) => item.slug === slug);
        setEbook(target);
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEbook();
  }, [slug]);

  const handleAddToCart = () => {
    if (!ebook) return;
    
    addToCart({
      id: ebook.id,
      title: ebook.title,
      slug: ebook.slug,
      price: ebook.price,
      discounted_price: ebook.discounted_price,
      thumbnail: ebook.thumbnail_url || ebook.thumbnail,
      product_type: 'ebook',
      quantity: 1
    });
    // Optional: Open the sidebar automatically
    setIsOpen(true);
  };

  const handleBuyNow = () => {
    if (!isItemInCart) {
        handleAddToCart();
    }
    navigate('/checkout');
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950">
      <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
      <p className="text-slate-500 font-bold animate-pulse uppercase tracking-widest text-xs">Fetching book details...</p>
    </div>
  );

  if (!ebook) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950 px-6 text-center">
      <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">E-book not found</h2>
      <p className="text-slate-500 mb-8 max-w-md">The book you are looking for might have been moved or the URL is incorrect.</p>
      <Link to="/ebooks" className="bg-primary text-white px-8 py-3 rounded-2xl font-black uppercase text-xs tracking-widest">Back to Library</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT: Cover & Specs */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 group"
              >
                <img 
                  src={ebook.thumbnail_url || ebook.thumbnail} 
                  alt={ebook.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
              </motion.div>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] uppercase font-black text-slate-400 block mb-1 tracking-widest">Format</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white uppercase">{ebook.format || 'Digital PDF'}</span>
                 </div>
                 <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] uppercase font-black text-slate-400 block mb-1 tracking-widest">Pages</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{ebook.pages || '240+'}</span>
                 </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
                <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest mb-4">
                    <span className="bg-primary/10 px-2 py-1 rounded-md">{ebook.category?.name}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span className="text-slate-500 font-bold">Product ID: {ebook.id}</span>
                </div>

                <h1 className="text-4xl lg:text-7xl font-black text-slate-900 dark:text-white mb-6 leading-[1] tracking-tighter">
                {ebook.title}
                </h1>
                
                <p className="text-xl text-slate-500 dark:text-slate-400 mb-10 italic">
                A masterpiece by <span className="text-slate-900 dark:text-white font-bold not-italic underline decoration-primary/30 underline-offset-4">{ebook.author}</span>
                </p>

                {/* Price & Action Card */}
                <div className="bg-slate-50 dark:bg-slate-900/50 p-8 md:p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm mb-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-center md:text-left">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-2">Secure Lifetime Access</span>
                            <div className="flex items-center gap-3">
                            <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                                ৳{ebook.discounted_price}
                            </span>
                            {ebook.is_discounted && (
                                <span className="text-xl text-slate-400 line-through font-bold">৳{ebook.price}</span>
                            )}
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            {/* ADD TO CART TOGGLE */}
                            <button
                                onClick={handleAddToCart}
                                className={`flex-grow px-8 py-5 rounded-2xl font-black uppercase text-xs tracking-widest transition-all flex items-center justify-center gap-2
                                    ${isItemInCart 
                                        ? "bg-emerald-500 text-white" 
                                        : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-primary hover:text-white"
                                    }`}
                            >
                                {isItemInCart ? <Check size={18} /> : <ShoppingCart size={18} />}
                                {isItemInCart ? "In Cart" : "Add to Cart"}
                            </button>

                            <button
                                onClick={handleBuyNow}
                                className="flex-grow px-8 py-5 bg-primary text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition shadow-xl shadow-primary/20 text-center uppercase text-xs tracking-widest"
                            >
                                Buy Now
                            </button>
                            
                            <button className="p-5 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 transition">
                                <Share2 className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content Sections */}
                <div className="space-y-16">
                    <section>
                        <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                            <BookOpen size={20} />
                        </div>
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Overview</h2>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-medium">
                            {ebook.description} 
                        </p>
                    </section>

                    {/* What's Inside (Highlights) */}
                    {ebook.highlights && ebook.highlights.length > 0 && (
                    <section>
                        <h2 className="text-sm font-black text-slate-400 mb-8 tracking-[0.2em] uppercase">What's Inside</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {ebook.highlights.map((item: string, index: number) => (
                                <motion.div 
                                    whileHover={{ x: 5 }}
                                    key={index} 
                                    className="flex items-center gap-4 p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm"
                                >
                                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                                    </div>
                                    <span className="text-slate-700 dark:text-slate-300 font-bold text-sm">{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                    )}

                    {/* Trust Badges */}
                    <div className="pt-10 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-x-10 gap-y-6">
                        <div className="flex items-center gap-3">
                            <ShieldCheck className="w-6 h-6 text-emerald-500" />
                            <div>
                                <span className="text-[10px] font-black text-slate-400 uppercase block leading-none">Protection</span>
                                <span className="text-xs font-bold text-slate-900 dark:text-white uppercase">Safe Purchase</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Globe className="w-6 h-6 text-blue-500" />
                            <div>
                                <span className="text-[10px] font-black text-slate-400 uppercase block leading-none">Format</span>
                                <span className="text-xs font-bold text-slate-900 dark:text-white uppercase">Global Digital</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
                            <div>
                                <span className="text-[10px] font-black text-slate-400 uppercase block leading-none">Rating</span>
                                <span className="text-xs font-bold text-slate-900 dark:text-white uppercase">Top Rated</span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EbookDetail;