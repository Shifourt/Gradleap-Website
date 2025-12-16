import React from 'react';
import { Star, BookOpen } from 'lucide-react';

export interface EbookCardProps {
  id: number;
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
  title,
  author,
  price,
  rating,
  image,
  pages,
  format,
}) => {
  return (
    <div className="card shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden">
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
        <h3 className="font-semibold text-lg mb-1 line-clamp-2 hover:text-primary transition">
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
        <div className="mt-auto pt-4 border-t border-default flex items-center justify-between gap-3">
          <div>
            <p className="text-primary font-bold text-xl">
              ${price}
            </p>
            <p className="text-xs text-muted">
              {format}
            </p>
          </div>

          <button className="btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm rounded-xl">
            <BookOpen className="w-4 h-4" />
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default EbookCard;
