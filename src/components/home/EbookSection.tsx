import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookMarked, Sparkles, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';
import BookCard from '../BookCard';
import { bookService } from '../../api/bookService';
import { useAuth } from '../../context/AuthContext';
import { useEnrolledCourses } from '../../hooks/useEnrolledCourses';

const EbookSection = () => {
  const [allBooks, setAllBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Sync ownership data for the home page cards
  const { user } = useAuth();
  const { enrolledEbooks } = useEnrolledCourses(user);

  useEffect(() => {
    bookService.getAllBooks()
      .then(data => setAllBooks(data || []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // 🛡️ OWNERSHIP CHECK HELPER & FILTERING
  const featuredBooks = useMemo(() => {
    const isOwned = (book: any) => {
      // Physical books can be bought multiple times, so only filter out DIGITAL ones
      if (!user || book.product_type !== 'DIGITAL') return false;
      
      const targetId = String(book.id);
      return Array.isArray(enrolledEbooks) && enrolledEbooks.some((item: any) => 
        String(item.id) === targetId || 
        String(item.book?.id) === targetId || 
        String(item.book_id) === targetId ||
        String(item.item_details?.id) === targetId
      );
    };

    // 1. Remove books the user already owns
    const unownedBooks = allBooks.filter(book => !isOwned(book));

    // 2. Prioritize featured books if your backend supports it, otherwise take top 4
    const featured = unownedBooks.filter(b => b.is_featured);
    return featured.length > 0 ? featured.slice(0, 4) : unownedBooks.slice(0, 4);
    
  }, [allBooks, user, enrolledEbooks]);

  return (
    <section className="py-24 relative overflow-hidden bg-white dark:bg-slate-950">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-0 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <motion.div 
             initial={{ opacity: 0, y: 20 }} 
             whileInView={{ opacity: 1, y: 0 }} 
             viewport={{ once: true }}
             className="max-w-2xl"
           >
             <div className="flex items-center gap-2 mb-4">
               <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-xl">
                 <BookMarked className="w-4 h-4 text-amber-600" />
               </div>
               <span className="text-amber-600 font-black tracking-[0.2em] text-[10px] uppercase">
                 Curated Library
               </span>
             </div>
             <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tighter">
               Master the Craft with <br />
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-primary to-purple-500">
                 Premium Resources
               </span>
             </h2>
           </motion.div>

           <Link 
             to={ROUTES.EBOOKS} 
             className="group flex items-center gap-3 px-8 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all hover:border-primary hover:shadow-xl hover:shadow-primary/5"
           >
             Explore Full Library 
             <div className="p-1.5 bg-white dark:bg-slate-800 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
               <ArrowRight className="w-4 h-4" />
             </div>
           </Link>
        </div>

        {/* Loading / Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="animate-spin text-primary" size={32} />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Loading Vault...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10 justify-items-center">
            {featuredBooks.length > 0 ? (
              featuredBooks.map((book) => (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="w-full"
                >
                  <BookCard {...book} enrolledEbooks={enrolledEbooks} />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-slate-500 font-bold">
                You've unlocked all our featured resources! Check out the full library for more.
              </div>
            )}
          </div>
        )}

        {/* Bottom Feature Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-8 rounded-[2.5rem] bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
              <Sparkles size={28} />
            </div>
            <div>
              <h4 className="font-black text-slate-900 dark:text-white uppercase text-xs tracking-tight">New Books Added Weekly</h4>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Stay updated with the latest trends in tech and academia.</p>
            </div>
          </div>
          
          <div className="flex -space-x-3 overflow-hidden">
             {[1,2,3,4].map(i => (
               <div key={i} className="inline-block h-10 w-10 rounded-full ring-4 ring-white dark:ring-slate-950 bg-slate-200 dark:bg-slate-800">
                  <img 
                    className="h-full w-full rounded-full object-cover" 
                    src={`https://i.pravatar.cc/100?img=${i+10}`} 
                    alt="User" 
                  />
               </div>
             ))}
             <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white ring-4 ring-white dark:ring-slate-950">
               +1k
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EbookSection;