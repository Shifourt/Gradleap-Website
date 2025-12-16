import React from "react";
import { Calendar, Clock, Timer, Play } from "lucide-react";
import { LiveClass } from "../utils/types";

interface LiveClassCardProps {
  liveClass: LiveClass;
}

export const LiveClassCard: React.FC<LiveClassCardProps> = ({ liveClass }) => {
  return (
    <div className="card border-default shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col sm:flex-row gap-6 p-5">

      {/* Thumbnail */}
      <div className="relative w-full sm:w-56 h-40 sm:h-36 rounded-xl overflow-hidden flex-shrink-0">
        <img
          src={liveClass.thumbnail}
          alt={liveClass.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <div className="w-12 h-12 bg-white/30 dark:bg-slate-800/50 backdrop-blur rounded-full flex items-center justify-center">
            <Play className="w-5 h-5 text-white ml-0.5" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col text-center sm:text-left">

        {/* Title & Status */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
          <h3 className="text-lg sm:text-xl font-bold">
            {liveClass.title}
          </h3>

          {liveClass.enrolled ? (
            <span className="inline-block px-3 py-1 bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 rounded-full text-xs font-bold uppercase tracking-wide">
              Enrolled
            </span>
          ) : (
            <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300 rounded-full text-xs font-bold uppercase tracking-wide">
              Upcoming
            </span>
          )}
        </div>

        <p className="text-muted text-sm mb-4">
          with {liveClass.instructor}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap justify-center sm:justify-start gap-3 text-sm text-muted mb-5">
          <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-muted-bg border border-default">
            <Calendar className="w-4 h-4" />
            {liveClass.date}
          </div>

          <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-muted-bg border border-default">
            <Clock className="w-4 h-4" />
            {liveClass.time}
          </div>

          <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-muted-bg border border-default">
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
              className="btn-primary w-full sm:w-auto"
            >
              Join Class
            </a>
          ) : (
            <button className="w-full sm:w-auto btn-outline">
              Enroll Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
