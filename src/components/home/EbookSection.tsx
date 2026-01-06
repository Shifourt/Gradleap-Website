import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookMarked, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_EBOOKS } from '../../utils/constants';
import { ROUTES } from '../../routes/routes';
import EbookCard from '../EbookCard';

const EbookSection = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950/50 relative overflow-hidden">
      {/* Decorative Background Texture */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 text-center md:text-left gap-8">
           <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
           >
             <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
               <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                 <BookMarked className="w-4 h-4 text-amber-600" />
               </div>
               <span className="text-amber-600 dark:text-amber-500 font-black tracking-widest text-[10px] uppercase">
                  Digital Library
               </span>
             </div>
             <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">
               Master the Craft with <br />
               <span className="italic font-serif font-light text-slate-500 dark:text-slate-400">Premium E-Books</span>
             </h2>
           </motion.div>

           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
           >
             <Link 
               to={ROUTES.EBOOKS} 
               className="group flex items-center gap-3 px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-slate-900 dark:text-white shadow-sm hover:shadow-xl hover:border-primary transition-all duration-300"
             >
               Explore Full Library 
               <div className="p-1 bg-slate-100 dark:bg-slate-800 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                 <ArrowRight className="w-4 h-4" />
               </div>
             </Link>
           </motion.div>
        </div>

        {/* Ebook Grid with Entrance Animation */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {MOCK_EBOOKS.map((ebook) => (
            <motion.div 
              key={ebook.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 }
              }}
            >
              <EbookCard {...ebook} />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Callout */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 p-8 rounded-[2.5rem] bg-gradient-to-r from-primary/5 via-transparent to-blue-500/5 border border-slate-200/50 dark:border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Sparkles className="text-primary w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">New Books Added Weekly</h4>
              <p className="text-sm text-slate-500">Stay updated with the latest trends in tech and academia.</p>
            </div>
          </div>
          <button className="text-sm font-black text-primary hover:underline">
            Request a Topic
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default EbookSection;