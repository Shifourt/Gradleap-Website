import { BookOpen, Video, X, Home, ChevronLeft } from "lucide-react"; // Added Home icon
import { Link } from "react-router-dom"; // Import Link
import { ROUTES } from "@/src/routes/routes"; // Import your routes constant
import ThemeToggle from "@/src/components/navbar/ThemeToggle";
import { div } from "framer-motion/client";

const DashboardSidebar = ({ activeType, onChange, onClose }) => {
  return (
    <aside className="relative w-72 bg-white/90 dark:bg-slate-950/80
        border-b border-default
        transition-colors p-5 h-full flex flex-col">
      {/* Desktop collapse button */}
      <button
        onClick={onClose}
        className="hidden lg:flex absolute -right-3 top-6 w-7 h-7 items-center justify-center 
                  rounded-full bg-white dark:bg-slate-800 border shadow"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      
      {/* Top Section: Logo & Close */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold">GradLeap</h2>
        {/* Theme Toggle */}
        <ThemeToggle />
        {onClose && (
          <button onClick={onClose} className="lg:hidden">
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Main Navigation */}
      <nav className="space-y-2 flex-grow">
        <Link
          to="/dashboard"
          onClick={() => onChange("recorded")}
          className={`w-full px-4 py-3 rounded-xl flex gap-3 transition-colors
            ${activeType === "recorded" ? "bg-white text-[#5A2D82] font-semibold" : "hover:bg-white/10"}`}
        >
          <BookOpen /> Recorded Courses
        </Link>

        <Link
          to="/dashboard"
          onClick={() => onChange("live")}
          className={`w-full px-4 py-3 rounded-xl flex gap-3 transition-colors
            ${activeType === "live" ? "bg-white text-[#5A2D82] font-semibold" : "hover:bg-white/10"}`}
        >
          <Video /> Live Courses
        </Link>
      </nav>

      {/* Bottom Section: Back to Home */}
      <div className="pt-4 border-t border-white/10">
        <Link
          to={ROUTES.HOME}
          className="w-full px-4 py-3 rounded-xl flex gap-3"
        >
          <Home /> Back to Website
        </Link>
      </div>
    </aside>
  );
};

export default DashboardSidebar;