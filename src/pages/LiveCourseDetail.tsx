import React from "react";
import { useParams, Link } from "react-router-dom";
import { MOCK_LIVE_CLASSES } from "../utils/constants";
import { Calendar, Clock, Timer, Play } from "lucide-react";

const LiveCourseDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // Find the live class by ID or slug
  const liveClass = MOCK_LIVE_CLASSES.find(c => c.slug.toString() === slug || c.title.toLowerCase().replace(/\s+/g, "-") === slug);

  if (!liveClass) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <h2 className="text-2xl font-bold">Live class not found.</h2>
        <Link to="/courses/live" className="text-primary mt-4 inline-block hover:underline">
          Go back to live classes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light dark:bg-dark py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6 sm:p-10 space-y-6">

        {/* Title & Instructor */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h1 className="text-3xl font-bold">{liveClass.title}</h1>
          <span className="text-muted">with {liveClass.instructor}</span>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 text-sm text-muted">
          <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-muted-bg border border-default">
            <Calendar className="w-4 h-4" /> {liveClass.date}
          </div>
          <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-muted-bg border border-default">
            <Clock className="w-4 h-4" /> {liveClass.time}
          </div>
          <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-muted-bg border border-default">
            <Timer className="w-4 h-4" /> {liveClass.duration}
          </div>
        </div>

        {/* Thumbnail */}
        <div className="relative w-full h-64 sm:h-80 rounded-xl overflow-hidden">
          <img
            src={liveClass.thumbnail}
            alt={liveClass.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/30 dark:bg-slate-800/50 backdrop-blur rounded-full flex items-center justify-center">
              <Play className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-xl font-semibold mb-2">About this class</h2>
          <p className="text-muted">{liveClass.description || "No description available."}</p>
        </div>

        {/* Meet Link */}
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition"
        >
          Enroll Now
        </Link>

        {/* Back Link */}
        <Link
          to="/courses/live"
          className="block mt-4 text-primary hover:underline"
        >
          ← Back to Live Classes
        </Link>
      </div>
    </div>
  );
};

export default LiveCourseDetail;
