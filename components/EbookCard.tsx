import React from "react";
import { Star, BookOpen } from "lucide-react";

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
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden">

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

        <h3 className="font-semibold text-lg text-gray-900 mb-1 line-clamp-2 hover:text-primary transition">
          {title}
        </h3>

        <p className="text-sm text-gray-500 mb-3 truncate">
          by {author}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-gray-700 font-medium">{rating}</span>
          </div>
          <span className="text-gray-300">•</span>
          <span>{pages} pages</span>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
          <div>
            <p className="text-primary font-bold text-xl">
              ${price}
            </p>
            <p className="text-xs text-gray-400">
              {format}
            </p>
          </div>

          <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition">
            <BookOpen className="w-4 h-4" />
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default EbookCard;
