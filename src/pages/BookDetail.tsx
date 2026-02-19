import React, { useEffect, useState, useMemo } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { 
  Globe, ShieldCheck, CheckCircle, 
  Loader2, BookOpen, ShoppingCart, 
  Check, Hash, Truck, Download, ArrowRight 
} from 'lucide-react';
import { bookService } from "../api/bookService";
import { useCartStore } from "../store/useCartStore";
import { useAuth } from '../context/AuthContext';
import { useEnrolledCourses } from '../hooks/useEnrolledCourses';
import { motion } from 'framer-motion';
import { SmartImage } from "../components/SmartImage"; 

const BookDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [book, setBook] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);
  const setIsOpen = useCartStore((state: any) => state.setIsOpen);

  const { enrolledEbooks } = useEnrolledCourses(user);

  // 🛡️ OMNI-CATCH: Check if it's in the cart
  const isItemInCart = Array.isArray(cart) && cart.some(
    (item) => item.item_id === book?.id && item.item_type === 'BOOK'
  );

  // 🛡️ OWNERSHIP CHECK: Only applies to DIGITAL products
  const isOwnedEbook = useMemo(() => {
    if (!isAuthenticated || !user || !book || book.product_type !== 'DIGITAL') return false;
    
    const targetId = String(book.id);
    return Array.isArray(enrolledEbooks) && enrolledEbooks.some((item: any) => 
      String(item.id) === targetId || 
      String(item.book?.id) === targetId || 
      String(item.book_id) === targetId ||
      String(item.item_details?.id) === targetId
    );
  }, [isAuthenticated, user, book, enrolledEbooks]);

  useEffect(() => { 
    window.scrollTo(0, 0);
    const fetchBook = async () => {
      try {
        setLoading(true);
        if (slug) {
          const data = await bookService.getBookBySlug(slug);
          setBook(data);
        }
      } catch (err) {
        console.error("Error fetching book:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [slug]);

  const handleAddToCart = async () => {
    if (!book) return;
    
    const fallbackDetails = {
      title: book.title,
      thumbnail: book.thumbnail || book.cover_image,
      price: book.price,
      discounted_price: book.discounted_price
    };

    try {
      await addToCart(book.id, 'EBOOK', fallbackDetails);
      if (typeof setIsOpen === 'function') setIsOpen(true);
    } catch (error) {
      console.error("Failed to add to cart:", error);
    }
  };

  const handleBuyNow = async () => {
    if (!isItemInCart) {
      await handleAddToCart();
    }
    navigate('/checkout');
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950">
      <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
      <p className="text-slate-500 font-black uppercase tracking-widest text-[10px]">Accessing Library...</p>
    </div>
  );

  if (!book) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950 px-6 text-center">
      <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Book Not Found</h2>
      <Link to="/books" className="bg-primary text-white px-8 py-3 rounded-2xl font-black uppercase text-xs tracking-widest">Back to Books</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT: Cover & Quick Info */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 group"
              >
                <SmartImage 
                  src={book.thumbnail || book.cover_image || 'https://placehold.co/400x600?text=No+Cover'} 
                  alt={book.title} 
                  maxSizeKB={100}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </motion.div>
              
              <div className="grid grid-cols-2 gap-4">
                 {[
                   { 
                     label: 'Format', 
                     value: book.product_type || 'Standard', 
                     icon: book.product_type === 'DIGITAL' ? <Download size={14}/> : <Truck size={14}/> 
                   },
                   { label: 'Pages', value: book.pages ? `${book.pages} Pages` : 'N/A', icon: <BookOpen size={14}/> },
                   { label: 'Language', value: book.language || 'English', icon: <Globe size={14}/> },
                   { label: 'ISBN', value: book.isbn || 'N/A', icon: <Hash size={14}/> }
                 ].map((spec, i) => (
                   <div key={i} className="p-4 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-primary">{spec.icon}</span>
                        <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">{spec.label}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white uppercase truncate block">
                        {spec.value}
                      </span>
                   </div>
                 ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Content & Actions */}
          <div className="lg:col-span-8">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest mb-4">
                    <span className="bg-primary/10 px-3 py-1 rounded-full">{book.category?.name || "General"}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    {book.is_in_stock ? (
                      <span className="text-emerald-500 flex items-center gap-1"><CheckCircle size={12}/> Available</span>
                    ) : (
                      <span className="text-rose-500 font-bold">Sold Out</span>
                    )}
                </div>

                <h1 className="text-4xl lg:text-7xl font-black text-slate-900 dark:text-white mb-6 leading-[1] tracking-tighter capitalize">
                  {book.title}
                </h1>
                
                <p className="text-xl text-slate-500 dark:text-slate-400 mb-10 italic">
                  Authored by <span className="text-slate-900 dark:text-white font-bold not-italic underline decoration-primary/30 underline-offset-4">{book.author}</span>
                </p>

                {/* Pricing Card */}
                <div className="bg-slate-50 dark:bg-slate-900/50 p-8 md:p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm mb-12 relative overflow-hidden">
                    <div className="absolute -right-8 -bottom-8 text-slate-200 dark:text-slate-800/50 opacity-20 transform -rotate-12">
                      {book.product_type === 'DIGITAL' ? <Download size={160} /> : <Truck size={160} />}
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
                        <div className="text-center md:text-left">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-2">
                              {book.product_type === 'DIGITAL' ? 'Instant Download' : 'Physical Shipping'}
                            </span>
                            <div className="flex items-center gap-3">
                              <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                                  ৳{book.discounted_price ? parseFloat(book.discounted_price).toLocaleString() : parseFloat(book.price || "0").toLocaleString()}
                              </span>
                              {book.is_discounted && book.price && (
                                  <span className="text-xl text-slate-400 line-through font-bold">৳{parseFloat(book.price).toLocaleString()}</span>
                              )}
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            {/* ✅ CONDITIONAL RENDER: If owned E-Book, show Dashboard link */}
                            {isOwnedEbook ? (
                                <button
                                    onClick={() => navigate('/dashboard')}
                                    className="flex-grow px-10 py-5 bg-emerald-500 text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition shadow-xl shadow-emerald-500/20 text-center uppercase text-xs tracking-widest flex items-center justify-center gap-2"
                                >
                                    <BookOpen size={18} /> Read Now
                                </button>
                            ) : (
                                <>
                                    <button
                                        onClick={handleAddToCart}
                                        disabled={!book.is_in_stock}
                                        className={`flex-grow px-8 py-5 rounded-2xl font-black uppercase text-xs tracking-widest transition-all flex items-center justify-center gap-2
                                            ${!book.is_in_stock ? "bg-slate-200 text-slate-400 cursor-not-allowed" : 
                                              isItemInCart 
                                                ? "bg-emerald-500 text-white" 
                                                : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-primary hover:text-white"
                                            }`}
                                    >
                                        {isItemInCart ? <Check size={18} /> : <ShoppingCart size={18} />}
                                        {isItemInCart ? "In Cart" : "Add to Cart"}
                                    </button>

                                    <button
                                        onClick={handleBuyNow}
                                        disabled={!book.is_in_stock}
                                        className="flex-grow px-10 py-5 bg-primary text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition shadow-xl shadow-primary/20 text-center uppercase text-xs tracking-widest disabled:opacity-50 disabled:hover:scale-100"
                                    >
                                        Buy Now
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="space-y-16">
                    <section>
                        <div className="flex items-center gap-3 mb-8">
                          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                              <BookOpen size={24} />
                          </div>
                          <div>
                            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase leading-none">About the Book</h2>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Detailed Overview</p>
                          </div>
                        </div>
                        <div 
                          className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-medium prose dark:prose-invert max-w-none"
                          dangerouslySetInnerHTML={{ __html: book.description || "<p>No description available.</p>" }} 
                        />
                    </section>

                    {/* Trust/Support Badges */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-4 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-[2rem]">
                            <ShieldCheck className="w-8 h-8 text-emerald-500" />
                            <div>
                                <h4 className="font-black text-slate-900 dark:text-white uppercase text-xs">Verified Secure</h4>
                                <p className="text-xs text-slate-500">Your purchase is protected and encrypted.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-[2rem]">
                            <Globe className="w-8 h-8 text-blue-500" />
                            <div>
                                <h4 className="font-black text-slate-900 dark:text-white uppercase text-xs">{book.language || 'English'} Edition</h4>
                                <p className="text-xs text-slate-500">Full quality original content.</p>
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

export default BookDetail;