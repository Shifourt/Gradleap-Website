import React, { useEffect, useState, useMemo } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  Globe, ShieldCheck, CheckCircle,
  Loader2, BookOpen, ShoppingCart,
  Check, Truck, Download, Eye
} from 'lucide-react';
import { bookService } from "../../api/bookService";
import { useCartStore } from "../../store/useCartStore";
import { useAuth } from '../../context/AuthContext';
import { useEnrolledCourses } from '../../hooks/useEnrolledCourses';
import { m } from 'framer-motion';
import { SmartImage } from "../../components/SmartImage";
import { RelatedBundleCallout } from '../../components/RelatedBundleCallout';
import RelatedBooks from '../../components/RelatedBooks';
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
    if (!book) return;

    // ⚡️ Meta Pixel: InitiateCheckout
    const currentPrice = book.is_discounted ? (book.discounted_price || book.price) : book.price;
    fbEvent('InitiateCheckout', {
      content_name: book.title,
      value: Number(currentPrice),
      currency: 'BDT',
      num_items: (cart?.length || 0) + 1,
      content_ids: [book.slug || String(book.id)],
      content_type: 'product'
    });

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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors selection:bg-blue-100 pb-24 lg:pb-0">

      {/* 📱 MOBILE PERSISTENT BUY BAR (ULTRA USER FRIENDLY) */}
      {!loading && book && !isOwnedEbook && book.is_in_stock && (
        <m.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="lg:hidden fixed bottom-20 left-4 right-4 z-[100] bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-slate-200/50 dark:border-slate-700/50 p-4 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex items-center justify-between gap-4"
        >
          <div className="pl-2">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-0.5 whitespace-nowrap">Total Tuition</span>
            <span className="text-xl font-black text-slate-900 dark:text-white tracking-tighter">৳{Math.round(book.is_discounted ? (book.discounted_price || 0) : (book.price || 0))}</span>
          </div>
          <button
            onClick={handleBuyNow}
            className="flex-1 py-4 px-6 bg-primary text-white font-black rounded-2xl text-[12px] uppercase tracking-[0.1em] shadow-xl shadow-primary/20 active:scale-95 transition-all text-center whitespace-nowrap"
          >
            এখনই কিনুন
          </button>
        </m.div>
      )}

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-6 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* 📙 1. COVER SECTION (Left - 3col) */}
          <div className="lg:col-span-3 space-y-6">
            <m.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-[4/5.5] rounded-[2.5rem] overflow-hidden shadow-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 group"
            >
              <SmartImage
                src={book.thumbnail || book.cover_image}
                alt={book.title}
                maxSizeKB={100}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest text-primary border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-1.5">
                  {book.product_type === 'DIGITAL' ? <Download size={12} /> : <Truck size={12} />}
                  {book.product_type}
                </span>
              </div>

              {/* 👁️ PREVIEW OVERLAY */}
              <div className="absolute bottom-6 left-6 right-6">
                 <button 
                   onClick={() => book.preview_url ? window.open(book.preview_url, '_blank') : null}
                   className="w-full py-4 bg-white/10 dark:bg-black/20 backdrop-blur-xl border border-white/30 dark:border-white/10 text-white rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] hover:bg-white/20 transition-all flex items-center justify-center gap-2 shadow-2xl"
                 >
                   <Eye size={16} /> একটু পড়ে দেখুন
                 </button>
              </div>
            </m.div>

            <button className="w-full py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-primary transition-colors text-center">
              Add to wishlist
            </button>
          </div>

          {/* ⚡ 2. CORE INFO SECTION (Center - 6col) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-primary/5 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/10">
                  {book.category?.name || "Premium Library"}
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-200" />
                <span className={`text-[10px] font-black uppercase tracking-widest ${book.is_in_stock ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {book.is_in_stock ? "Instock Now" : "Out of Stock"}
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter leading-[1.1] capitalize">
                {book.title}
              </h1>

              <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400 font-medium">
                <p>By <span className="text-slate-900 dark:text-white font-black underline decoration-primary/20 underline-offset-4">{book.author}</span></p>
                <div className="w-px h-4 bg-slate-200 dark:bg-slate-800" />
                <div className="flex items-center gap-1.5 text-amber-500">
                  <CheckCircle size={14} />
                  <span className="text-[10px] font-black tracking-widest uppercase">Verified Resource</span>
                </div>
              </div>

              <div className="flex items-center gap-5 pt-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                    ৳{Math.round(book.is_discounted ? (book.discounted_price || 0) : (book.price || 0))}
                  </span>
                  {book.is_discounted && (
                    <div className="flex flex-col">
                      <span className="text-sm text-slate-400 line-through font-bold">৳{Math.round(book.price)}</span>
                      <span className="text-[9px] font-black text-rose-500 uppercase">Save {Math.round(((book.price - book.discounted_price) / book.price) * 100)}%</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                {isOwnedEbook ? (
                  <button onClick={() => navigate('/dashboard')} className="px-10 py-4 bg-emerald-500 text-white font-black rounded-2xl text-[12px] uppercase tracking-widest shadow-xl shadow-emerald-500/20 active:scale-95 transition-all flex items-center gap-3">
                    <BookOpen size={18} /> Start Reading
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handleBuyNow}
                      className="hidden lg:flex px-12 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl text-[18px] tracking-widest shadow-xl hover:bg-primary dark:hover:bg-primary hover:text-white active:scale-95 transition-all items-center justify-center"
                    >
                      এখনই কিনুন
                    </button>
                    <button
                      onClick={handleAddToCart}
                      className={`px-8 py-4 rounded-2xl font-black text-[12px] uppercase tracking-widest transition-all flex items-center gap-3 border-2
                         ${isItemInCart ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white shadow-sm' : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-900 shadow-sm'}`}
                    >
                      {isItemInCart ? <Check size={20} className="text-emerald-500" /> : <ShoppingCart size={20} />}
                      {isItemInCart ? "In Cart" : "Add to Cart"}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* HIGH-DENSITY MOBILE BUNDLE PLACEMENT (USER FRIENDLY) */}
            <div className="lg:hidden pt-4">
              <RelatedBundleCallout type="book" currentId={book.id} />
            </div>

            <div className="space-y-6 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Pages', value: book.pages || 'N/A', icon: <BookOpen size={12} /> },
                  { label: 'Language', value: book.language || 'Bengali', icon: <Globe size={12} /> },
                  { label: 'Edition', value: 'Latest', icon: <CheckCircle size={12} /> },
                  { label: 'Type', value: book.product_type || 'Standard', icon: <Truck size={12} /> }
                ].map((s, i) => (
                  <div key={i} className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                      {s.icon} <span className="text-[8px] font-black uppercase tracking-widest">{s.label}</span>
                    </div>
                    <span className="text-[11px] font-black text-slate-900 dark:text-white uppercase truncate">{s.value}</span>
                  </div>
                ))}
              </div>

              <div className="p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] shadow-sm">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 underline decoration-primary/20 underline-offset-4 decoration-2">Book Overview</h4>
                <div
                  className="prose prose-sm dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 font-medium leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: book.description || "<p>No description provided.</p>" }}
                />
              </div>
            </div>
          </div>

          {/* 🎁 3. BUNDLE SIDEBAR SECTION (Right - 3col) */}
          <div className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="sticky top-24">
              <RelatedBundleCallout type="book" currentId={book.id} variant="sidebar" />

              <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-[2rem] shadow-sm">
                <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400 mb-2">
                  <ShieldCheck size={18} />
                  <span className="text-[10px] font-black uppercase tracking-widest">GradLeap Verified</span>
                </div>
                <p className="text-[10px] text-blue-600/80 dark:text-blue-400/60 font-medium leading-relaxed">
                  100% Genuine educational resource. Secure checkout and instant delivery available for all formats.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* 📚 RELATED BOOKS SECTION */}
        {book && <RelatedBooks currentBookId={book.id} categoryId={book.category?.id} />}
      </div>
    </div>
  );
};

export default BookDetail;