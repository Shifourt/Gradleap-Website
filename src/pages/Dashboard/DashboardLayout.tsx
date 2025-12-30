import { useState } from "react";
import { Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { PanelLeftOpen, Menu } from "lucide-react"; 
import DashboardSidebar from "./DashboardSidebar";

const DashboardLayout = () => {
  const [activeType, setActiveType] = useState("recorded");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Professional Easing: Swift but smooth
  const sidebarTransition = { duration: 0.3, ease: [0.4, 0, 0.2, 1] }; 

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex overflow-hidden font-sans">
      
      {/* Sidebar Container */}
      <AnimatePresence mode="wait" initial={false}>
        {sidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 288, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={sidebarTransition}
            className="fixed lg:static z-50 h-screen border-r border-slate-200 dark:border-slate-800 whitespace-nowrap bg-white dark:bg-slate-950 shadow-2xl lg:shadow-none"
          >
            <DashboardSidebar
              activeType={activeType}
              onChange={setActiveType}
              onClose={() => setSidebarOpen(false)}
            />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto bg-slate-50/50 dark:bg-black">
        
        {/* Desktop Expand Button (Shows when sidebar is closed) */}
        <AnimatePresence>
          {!sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ delay: 0.1 }}
              className="hidden lg:block fixed top-6 left-6 z-40"
            >
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 
                           text-slate-500 hover:text-primary hover:border-primary/30 
                           shadow-sm hover:shadow-md transition-all"
                title="Expand Sidebar"
              >
                <PanelLeftOpen className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-2 -ml-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="font-semibold text-slate-900 dark:text-white">GradLeap</span>
          </div>
        </header>

        {/* Content Wrapper */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full">
           {/* Note: Layout animation on the content itself can cause performance hits 
              with complex dashboards. A simple fade in is usually more professional.
           */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="h-full"
          >
            <Outlet context={{ activeType }} />
          </motion.div>
        </main>
      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/20 dark:bg-black/50 backdrop-blur-[2px] z-40 lg:hidden"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default DashboardLayout;