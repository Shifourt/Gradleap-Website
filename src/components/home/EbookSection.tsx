import React from 'react';
import { motion } from 'framer-motion';
import { Star, BookOpen, ShoppingCart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_EBOOKS } from '../../utils/constants';
import { ROUTES } from '@/src/routes/routes';
import EbookCard from '../EbookCard';

const EbookSection = () => {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-200 dark:border-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
           <div>
             <span className="text-primary font-bold tracking-wider text-xs uppercase bg-primary/10 px-3 py-1 rounded-full">
                Knowledge Base
             </span>
             <h2 className="text-3xl font-bold mt-4 text-slate-900 dark:text-white">
               Premium <span className="italic font-serif text-slate-600 dark:text-slate-400">E-Books</span>
             </h2>
           </div>
           <Link to="/resources" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors flex items-center gap-1">
             Browse all resources <ArrowRight className="w-4 h-4" />
           </Link>
        </div>

        {/* Ebook Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_EBOOKS.map((ebook) => (
            <EbookCard key={ebook.id} {...ebook} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EbookSection;