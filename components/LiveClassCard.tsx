import React from "react";
import { Calendar, Clock, Timer, Play } from "lucide-react";
import { LiveClass } from "../utils/types";

interface LiveClassCardProps {
  liveClass: LiveClass;
}

export const LiveClassCard: React.FC<LiveClassCardProps> = ({ liveClass }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col sm:flex-row gap-6 p-5">

      {/* Thumbnail */}
      <div className="relative w-full sm:w-56 h-40 sm:h-36 rounded-xl overflow-hidden flex-shrink-0">
        <img
          src={liveClass.thumbnail}
          alt={liveClass.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <div className="w-12 h-12 bg-white/30 backdrop-blur rounded-full flex items-center justify-center">
            <Play className="w-5 h-5 text-white ml-0.5" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col text-center sm:text-left">

        {/* Title & Status */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900">
            {liveClass.title}
          </h3>

          {liveClass.enrolled ? (
            <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide">
              Enrolled
            </span>
          ) : (
            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold uppercase tracking-wide">
              Upcoming
            </span>
          )}
        </div>

        <p className="text-gray-500 text-sm mb-4">
          with {liveClass.instructor}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap justify-center sm:justify-start gap-3 text-sm text-gray-600 mb-5">
          <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-gray-50 border border-gray-200">
            <Calendar className="w-4 h-4" />
            {liveClass.date}
          </div>

          <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-gray-50 border border-gray-200">
            <Clock className="w-4 h-4" />
            {liveClass.time}
          </div>

          <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-gray-50 border border-gray-200">
            <Timer className="w-4 h-4" />
            {liveClass.duration}
          </div>
        </div>

        {/* Action */}
        <div className="mt-auto">
          {liveClass.enrolled ? (
            <a
              href={liveClass.meetLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/30 hover:bg-primary/90 transition"
            >
              Join Class
            </a>
          ) : (
            <button className="w-full sm:w-auto px-6 py-3 border border-primary text-primary font-semibold rounded-xl hover:bg-primary/10 transition">
              Enroll Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
