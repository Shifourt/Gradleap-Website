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
        group block
        bg-white dark:bg-slate-900
        rounded-2xl p-5
        border border-slate-100 dark:border-slate-800
        hover:border-primary/30 hover:shadow-xl
        transition-all duration-300
        focus:outline-none focus:ring-2 focus:ring-primary/30
      "
    >
      <div className="flex gap-5">
        {/* 3D Book Cover */}
        <div className="relative w-28 flex-shrink-0 perspective-1000">
          <div
            className="
              relative w-full aspect-[2/3]
              rounded-md shadow-md
              transform-style-3d rotate-y-12
              group-hover:rotate-y-0
              transition-transform duration-500
              origin-left
            "
          >
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="w-full h-full object-cover rounded-md"
            />
            {/* Spine shadow */}
            <div className="absolute inset-y-0 left-0 w-1 bg-black/20 rounded-l-md" />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between flex-grow py-1">
          <div>
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Ebook
              </span>

              <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                <Star className="w-3 h-3 fill-current" />
                {rating}
              </div>
            </div>

            <h3 className="
              font-bold mt-2 leading-tight
              text-slate-900 dark:text-slate-100
              group-hover:text-primary transition-colors
            ">
              {title}
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              by {author}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                {pages} pgs
              </span>

              <span className="
                uppercase border
                border-slate-200 dark:border-slate-700
                px-1.5 rounded
              ">
                {format}
              </span>
            </div>

            <div className="flex items-center justify-between mt-2">
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                ${price}
              </span>

              <span className="
                px-3 py-1.5 text-xs font-semibold
                rounded-lg
                bg-slate-100 dark:bg-slate-800
                text-slate-900 dark:text-white
                group-hover:bg-primary group-hover:text-white
                transition-colors
              ">
                Details
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EbookCard;
