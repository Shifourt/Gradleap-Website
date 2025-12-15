import React from "react";
import { Star, Clock, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface CourseCardProps {
  id: number;
  title: string;
  instructor: string;
  price: number;
  rating: number;
  image: string;
  duration: string;
  category: string;
}

const CourseCard: React.FC<CourseCardProps> = ({
  id,
  title,
  instructor,
  price,
  rating,
  image,
  duration,
  category,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">

      {/* Image */}
      <div className="relative h-44 sm:h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-primary">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">

        {/* Meta */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            <span className="truncate max-w-[140px]">{instructor}</span>
          </div>

          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-gray-800 font-medium">{rating}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 hover:text-primary transition">
          {title}
        </h3>

        {/* Duration */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Clock className="w-4 h-4" />
          <span>{duration}</span>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <span className="text-2xl font-bold text-gray-900">
            ${price}
          </span>

          <Link
            to={`/courses/${id}`}
            className="inline-flex items-center justify-center gap-2 text-primary font-semibold hover:text-secondary transition"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
