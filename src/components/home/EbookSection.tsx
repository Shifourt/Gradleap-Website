import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookMarked, Sparkles, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';
import EbookCard from '../EbookCard';
import { ebookService } from '../../api/ebookService';

const EbookSection = () => {
  const [featuredEbooks, setFeaturedEbooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ebookService.getAllEbooks()
      .then(data => setFeaturedEbooks(data.slice(0, 3)))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 text-center md:text-left gap-8">
           <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
             <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
               <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg"><BookMarked className="w-4 h-4 text-amber-600" /></div>
               <span className="text-amber-600 font-black tracking-widest text-[10px] uppercase">Digital Library</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">Master the Craft with <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-primary to-purple-500">Premium E-Books</span></h2>
           </motion.div>
           <Link to={ROUTES.EBOOKS} className="group flex items-center gap-3 px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold shadow-sm hover:border-primary transition-all">
             Explore Full Library 
             <div className="p-1 bg-slate-100 dark:bg-slate-800 rounded-full group-hover:bg-primary group-hover:text-white transition-colors"><ArrowRight className="w-4 h-4" /></div>
           </Link>
        </div>

        {/* Loading / Grid */}
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredEbooks.map((ebook) => (
              <EbookCard key={ebook.id} {...ebook} />
            ))}
          </div>
        )}

        <div className="mt-20 p-8 rounded-[2.5rem] bg-gradient-to-r from-primary/5 via-transparent to-blue-500/5 border border-slate-200/50 dark:border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center"><Sparkles className="text-primary w-6 h-6" /></div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">New Books Added Weekly</h4>
              <p className="text-sm text-slate-500">Stay updated with the latest trends in tech and academia.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EbookSection;