import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Star, BookOpen, FileText } from 'lucide-react';
import { MOCK_EBOOKS } from '../utils/constants';

const EbookDetail: React.FC = () => {
  const { slug } = useParams();
  const ebook = MOCK_EBOOKS.find(e => e.slug === slug);

  if (!ebook) {
    return (
      <div className="py-20 text-center text-slate-600 dark:text-slate-400">
        E-book not found
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* Cover */}
        <div>
          <img
            src={ebook.image}
            alt={ebook.title}
            className="rounded-2xl shadow-md w-full"
          />
        </div>

        {/* Info */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              {ebook.title}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              by {ebook.author}
            </p>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-6 text-sm text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500" />
              {ebook.rating}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {ebook.pages} pages
            </span>
            <span className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              {ebook.format}
            </span>
          </div>

          {/* Description */}
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            {ebook.description}
          </p>

          {/* Highlights */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">
              What you’ll learn
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-400">
              {ebook.highlights.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="pt-6 border-t border-default flex items-center justify-between">
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              ${ebook.price}
            </span>
            <Link
              to={`/checkout/ebook/${ebook.slug}`}
              className="btn-primary px-8"
            >
              Buy Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EbookDetail;
