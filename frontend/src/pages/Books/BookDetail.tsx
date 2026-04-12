import React, { useEffect, useState, useMemo } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  Globe, ShieldCheck, CheckCircle,
  Loader2, BookOpen, ShoppingCart,
  Check, Hash, Truck, Download, Eye
} from 'lucide-react';
import { bookService } from "../../api/bookService";
import { useCartStore } from "../../store/useCartStore";
import { useAuth } from '../../context/AuthContext';
import { useEnrolledCourses } from '../../hooks/useEnrolledCourses';
import { m } from 'framer-motion';
import { SmartImage } from "../../components/SmartImage";
import { storage, STORAGE_KEYS } from "../../utils/storage";
import { fbEvent } from '../../utils/pixel';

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

  const isItemInCart = Array.isArray(cart) && cart.some(
    (item) => item.item_id === book?.id && item.item_type === 'BOOK'
  );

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
      if (!slug) return;
      try {
        setLoading(true);
        const data = await bookService.getBookBySlug(slug);
        
        if (!data || !data.id) {
          setBook(null);
          return;
        }

        setBook(data);

        // 🛡️ Meta Tracker
        const finalPrice = data.is_discounted ? (data.discounted_price || data.price) : data.price;
        fbEvent('ViewContent', {
          content_name: data.title,
          content_category: data.category?.name || 'Books',
          content_ids: [data.slug || String(data.id)],
          content_type: 'product',
          value: Number(finalPrice),
          currency: 'BDT'
        });
      } catch (err) {
        console.error("🔥 Book Detail Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [slug]);

  const handleAddToCart = async () => {
    if (!book) return;
    
    // Check if it's a physical book
    const isPhysical = book.product_type === 'PHYSICAL';

    const fallbackDetails = {
      title: book.title,
      thumbnail: book.thumbnail || book.cover_image,
      price: book.price,
      discounted_price: book.discounted_price,
      product_type: book.product_type // Pass the actual product type
    };
    try {
      // ⚡️ Meta Pixel: InitiateCheckout
      const currentPrice = book.is_discounted ? (book.discounted_price || book.price) : book.price;
      fbEvent('InitiateCheckout', {
        value: Number(currentPrice),
        currency: 'BDT',
        num_items: cart.length,
        content_ids: cart.map(item => String(item.item_id)),
        content_type: 'product'
      });

      // ⚡️ Meta Pixel: AddToCart
      const finalPrice = book.is_discounted ? (book.discounted_price || book.price) : book.price;
      fbEvent('AddToCart', {
        content_name: book.title,
        content_ids: [book.slug || String(book.id)],
        content_type: 'product',
        value: Number(finalPrice),
        currency: 'BDT'
      });

      // Use 'BOOK' if it's a book (which it is here)
      await addToCart(book.id, 'BOOK', fallbackDetails);
      if (typeof setIsOpen === 'function') setIsOpen(true);
    } catch (error) {
      console.error("Failed to add to cart:", error);
    }
  };

  const handleBuyNow = async () => {
    if (!isItemInCart) await handleAddToCart();
    navigate('/checkout');
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950 px-6 gap-6">
      <Loader2 className="w-10 h-10 text-primary animate-spin" />
      <m.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="flex flex-col items-center gap-4"
      >
        <p className="text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em] text-[10px]">Library link is taking long...</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-full font-black uppercase tracking-widest text-[9px] transition-all border border-primary/20 hover:scale-105 active:scale-95"
        >
          Reload Page
        </button>
      </m.div>
    </div>
  );

  if (!book) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950 px-6 text-center">
      <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Book Not Found</h2>
      <Link to="/books" className="bg-primary text-white px-8 py-3 rounded-2xl font-black uppercase text-xs tracking-widest">Back to Books</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 py-8 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* LEFT: Cover & Quick Info */}
          <div className="lg:col-span-4 w-full">
            <div className="sticky top-24 space-y-6 lg:space-y-8">
              <m.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="aspect-[3/4] rounded-[1.5rem] lg:rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 group"
              >
                <SmartImage
                  src={book.thumbnail || book.cover_image || 'https://placehold.co/400x600?text=No+Cover'}
                  alt={book.title}
                  maxSizeKB={100}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </m.div>

              <div className="grid grid-cols-2 gap-3 lg:gap-4">
                {[
                  {
                    label: 'Format',
                    value: book.product_type || 'Standard',
                    icon: book.product_type === 'DIGITAL' ? <Download size={14} /> : <Truck size={14} />
                  },
                  { label: 'Pages', value: book.pages ? `${book.pages}` : 'N/A', icon: <BookOpen size={14} /> },
                  { label: 'Language', value: book.language || 'Bengali', icon: <Globe size={14} /> },
                  { label: 'ISBN', value: book.isbn || 'N/A', icon: <Hash size={14} /> }
                ].map((spec, i) => (
                  <div key={i} className="p-3 lg:p-4 rounded-2xl lg:rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-primary">{spec.icon}</span>
                      <span className="text-[9px] uppercase font-black text-slate-400 tracking-widest">{spec.label}</span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-900 dark:text-white uppercase truncate block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Content & Actions */}
          <div className="lg:col-span-8 w-full overflow-hidden">
            <m.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="flex flex-wrap items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest mb-4">
                <span className="bg-primary/10 px-3 py-1 rounded-full">{book.category?.name || "General"}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300 hidden sm:block"></span>
                {book.is_in_stock ? (
                  <span className="text-emerald-500 flex items-center gap-1"><CheckCircle size={12} /> Available</span>
                ) : (
                  <span className="text-rose-500 font-bold">Sold Out</span>
                )}
              </div>

              {/* ✅ Added break-words to handle long Bengali/English titles */}
              <h1 className="text-3xl sm:text-4xl lg:text-7xl font-black text-slate-900 dark:text-white mb-6 leading-[1.1] tracking-tighter capitalize break-words">
                {book.title}
              </h1>

              <p className="text-lg lg:text-xl text-slate-500 dark:text-slate-400 mb-8 lg:mb-10 italic">
                Authored by <span className="text-slate-900 dark:text-white font-bold not-italic underline decoration-primary/30 underline-offset-4">{book.author}</span>
              </p>

              {/* Pricing Card - Reduced padding on mobile */}
              <div className="bg-slate-50 dark:bg-slate-900/50 p-6 lg:p-10 rounded-[2rem] lg:rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm mb-10 lg:mb-12 relative overflow-hidden">
                <div className="absolute -right-8 -bottom-8 text-slate-200 dark:text-slate-800/50 opacity-10 transform -rotate-12 pointer-events-none">
                  {book.product_type === 'DIGITAL' ? <Download size={120} /> : <Truck size={120} />}
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                  <div className="text-center md:text-left">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-2">
                      {book.product_type === 'DIGITAL' ? 'Instant access in dashboard' : 'Physical Shipping'}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                        ৳{book.is_discounted && book.discounted_price ? parseFloat(book.discounted_price).toLocaleString() : parseFloat(book.price || "0").toLocaleString()}
                      </span>
                      {book.is_discounted && book.price && (
                        <span className="text-lg lg:text-xl text-slate-400 line-through font-bold">৳{parseFloat(book.price).toLocaleString()}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    {isOwnedEbook ? (
                      <button
                        onClick={() => navigate('/dashboard')}
                        className="w-full sm:w-auto px-10 py-4 lg:py-5 bg-emerald-500 text-white font-black rounded-xl lg:rounded-2xl hover:scale-105 active:scale-95 transition shadow-xl shadow-emerald-500/20 text-center uppercase text-[10px] lg:text-xs tracking-widest flex items-center justify-center gap-2"
                      >
                        <BookOpen size={18} /> Read Now
                      </button>
                    ) : (
                      <>
                        {book.preview_url && (
                          <button
                            onClick={() => window.open(book.preview_url, '_blank')}
                            className="w-full sm:w-auto px-6 py-4 lg:py-5 border-2 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 rounded-xl lg:rounded-2xl font-black uppercase text-[10px] lg:text-xs tracking-widest hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                          >
                            <Eye size={18} /> Preview
                          </button>
                        )}
                        <button
                          onClick={handleAddToCart}
                          disabled={!book.is_in_stock}
                          className={`w-full sm:w-auto px-6 py-4 lg:py-5 rounded-xl lg:rounded-2xl font-black uppercase text-[10px] lg:text-xs tracking-widest transition-all flex items-center justify-center gap-2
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
                          className="w-full sm:w-auto px-10 py-4 lg:py-5 bg-primary text-white font-black rounded-xl lg:rounded-2xl hover:scale-105 active:scale-95 transition shadow-xl shadow-primary/20 text-center uppercase text-[10px] lg:text-xs tracking-widest disabled:opacity-50 disabled:hover:scale-100"
                        >
                          Buy Now
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Description - Added horizontal overflow protection */}
              <div className="space-y-12 lg:space-y-16">
                <section>
                  <div className="flex items-center gap-3 mb-6 lg:mb-8">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary/10 rounded-xl lg:rounded-2xl flex items-center justify-center text-primary">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase leading-none">About the Book</h2>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Detailed Overview</p>
                    </div>
                  </div>
                  {/* ✅ overflow-x-auto handles any rogue large images/tables in description */}
                  <div
                    className="text-slate-600 dark:text-slate-300 text-base lg:text-lg leading-relaxed font-medium prose dark:prose-invert max-w-full overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: book.description || "<p>No description available.</p>" }}
                  />
                </section>

                {/* Trust/Support Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 pt-10 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-4 p-5 lg:p-6 bg-slate-50 dark:bg-slate-900/50 rounded-[1.5rem] lg:rounded-[2rem]">
                    <ShieldCheck className="w-6 h-6 lg:w-8 lg:h-8 text-emerald-500 shrink-0" />
                    <div>
                      <h4 className="font-black text-slate-900 dark:text-white uppercase text-[10px]">Verified Secure</h4>
                      <p className="text-[10px] text-slate-500">Encrypted payment gateway.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-5 lg:p-6 bg-slate-50 dark:bg-slate-900/50 rounded-[1.5rem] lg:rounded-[2rem]">
                    <Globe className="w-6 h-6 lg:w-8 lg:h-8 text-blue-500 shrink-0" />
                    <div>
                      <h4 className="font-black text-slate-900 dark:text-white uppercase text-[10px]">{book.language || 'Bengali'} Edition</h4>
                      <p className="text-[10px] text-slate-500">Original high-quality content.</p>
                    </div>
                  </div>
                </div>
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;