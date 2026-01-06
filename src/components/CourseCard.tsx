import React from "react";
import { Star, Clock, User, ArrowRight, BarChart, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
// Adjust import based on your actual type definition file
import { CourseCardProps } from '../utils/types'; 

const CourseCard: React.FC<CourseCardProps> = ({
  id,
  slug,
  title,
  instructor,
  price,
  rating,
  image,
  duration,
  category,
  level,
}) => {
  return (
    <div className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-300 h-full">

      {/* 1. IMAGE AREA */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider text-primary border border-slate-200 dark:border-slate-800">
          {category}
        </span>

        {/* Level Badge (Bottom Right) */}
        {level && (
          <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded text-[10px] font-medium flex items-center gap-1">
            <BarChart className="w-3 h-3" /> {level}
          </span>
        )}
      </div>

      {/* 2. CONTENT AREA */}
      <div className="p-5 flex flex-col flex-grow">

        {/* Instructor & Rating */}
        <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-3">
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            <span className="truncate max-w-[120px]">{instructor}</span>
          </div>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{rating}</span>
          </div>
        </div>

        {/* Title */}
        <Link to={`/courses/recorded/${slug}`}>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 line-clamp-2 group-hover:text-primary transition-colors leading-tight">
            {title}
            </h3>
        </Link>

        {/* Metadata */}
        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-5">
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
            <Clock className="w-3.5 h-3.5" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Modules</span>
          </div>
        </div>

        {/* 3. FOOTER / ACTION */}
        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Price</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">
                ${price}
            </span>
          </div>

          <Link
            to={`/courses/recorded/${slug}`}
            className="px-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold group-hover:bg-primary group-hover:text-white transition-all flex items-center gap-2"
          >
            Details
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;