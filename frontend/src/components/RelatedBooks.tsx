import React, { useEffect, useState } from 'react';
import { m } from 'framer-motion';
import { bookService } from '../api/bookService';
import { Book } from '../types/shop';
import BookCard from './BookCard';
import { BookCardSkeleton } from './shared/skeletons/BookCardSkeleton';
import { ChevronRight } from 'lucide-react';

interface RelatedBooksProps {
  currentBookId: number;
  categoryId?: number;
}

const RelatedBooks: React.FC<RelatedBooksProps> = ({ currentBookId, categoryId }) => {
  const [relatedBooks, setRelatedBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelated = async () => {
      try {
        const allBooks = await bookService.getAllBooks();
        // Filter: Same category (if exists) and NOT the current book
        const filtered = allBooks
          .filter((b: Book) => b.id !== currentBookId && (!categoryId || b.category?.id === categoryId))
          .slice(0, 4); // Take top 4

        // If category filter results in too few books, fill with others
        if (filtered.length < 4) {
           const additional = allBooks
             .filter((b: Book) => b.id !== currentBookId && !filtered.find(f => f.id === b.id))
             .slice(0, 4 - filtered.length);
           setRelatedBooks([...filtered, ...additional]);
        } else {
           setRelatedBooks(filtered);
        }
      } catch (error) {
        console.error("Failed to fetch related books", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRelated();
  }, [currentBookId, categoryId]);

  if (!loading && relatedBooks.length === 0) return null;

  return (
    <section className="mt-16 lg:mt-24 border-t border-slate-100 dark:border-slate-800 pt-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase mb-1">
            এ জাতীয় আরো বই দেখুন
          </h2>
          <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Related from our library</p>
        </div>
        <button className="hidden sm:flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest hover:gap-3 transition-all">
          View All Library <ChevronRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {loading ? (
          [...Array(4)].map((_, i) => <BookCardSkeleton key={i} />)
        ) : (
          relatedBooks.map((book) => (
            <BookCard key={book.id} {...book} />
          ))
        )}
      </div>
    </section>
  );
};

export default RelatedBooks;
