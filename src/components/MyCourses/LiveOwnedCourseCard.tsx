import React from "react";
import { Calendar, Clock, Video } from "lucide-react";

const LiveOwnedCourseCard = ({ live }: any) => {
  return (
    <div className="card p-5 flex flex-col sm:flex-row gap-6">

      <img
        src={live.thumbnail}
        alt={live.title}
        className="w-full sm:w-52 h-32 object-cover rounded-xl"
      />

      <div className="flex-1">
        <h3 className="font-semibold text-lg mb-1">
          {live.title}
        </h3>

        <p className="text-sm text-muted mb-3">
          with {live.instructor}
        </p>

        <div className="flex flex-wrap gap-3 text-sm text-muted">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {live.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {live.time}
          </span>
        </div>

        {live.meetLink && (
          <a
            href={live.meetLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-primary font-medium"
          >
            <Video className="w-4 h-4" />
            Join Live Class
          </a>
        )}
      </div>
    </div>
  );
};

export default LiveOwnedCourseCard;
