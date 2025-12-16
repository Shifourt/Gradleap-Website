import React from 'react';
import { Star, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface EbookCardProps {
  id: number;
  slug: string;
  title: string;
  author: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  pages: number;
  format: string;
  published: string;
}

const EbookCard: React.FC<EbookCardProps> = ({
  slug,
  title,
  author,
  price,
  rating,
  image,
  pages,
  format,
}) => {
  return (
    <Link
      to={`/ebooks/${slug}`}
      className="
        card flex flex-col overflow-hidden
        transition-all duration-300
        hover:shadow-lg hover:-translate-y-1
        focus:outline-none focus:ring-2 focus:ring-primary/30
      "
    >
      {/* Cover */}
      <div className="h-56 sm:h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="
          font-semibold text-lg mb-1 line-clamp-2
          text-slate-900 dark:text-slate-100
          hover:text-primary transition
        ">
          {title}
        </h3>

        <p className="text-sm text-muted mb-3 truncate">
          by {author}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted mb-4">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-medium">{rating}</span>
          </div>
          <span className="opacity-40">•</span>
          <span>{pages} pages</span>
        </div>

        {/* Footer */}
        <div className="
          mt-auto pt-4
          border-t border-default
          flex items-center justify-between gap-3
        ">
          <div>
            <p className="text-primary font-bold text-xl">
              ${price}
            </p>
            <p className="text-xs text-muted">
              {format}
            </p>
          </div>

          <span className="
            inline-flex items-center gap-2
            px-4 py-2.5 text-sm font-medium
            rounded-xl
            bg-primary/10 text-primary
            dark:bg-primary/20
          ">
            <BookOpen className="w-4 h-4" />
            Details
          </span>
        </div>
      </div>
    </Link>
  );
};

export default EbookCard;
