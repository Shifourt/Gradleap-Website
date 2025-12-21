import { useState } from "react";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "./DashboardSidebar";

const DashboardLayout = () => {
  const [activeType, setActiveType] = useState("recorded");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
  {/* Sidebar */}
  {sidebarOpen && (
    <aside className="fixed lg:static z-50 h-screen">
      <DashboardSidebar
        activeType={activeType}
        onChange={setActiveType}
        onClose={() => setSidebarOpen(false)}
      />
    </aside>
  )}

  {/* Desktop open button */}
  {!sidebarOpen && (
    <button
      onClick={() => setSidebarOpen(true)}
      className="hidden lg:flex fixed top-6 left-4 z-30 
                 w-10 h-10 items-center justify-center
                 rounded-xl bg-white dark:bg-slate-900 border shadow"
    >
      ☰
    </button>
  )}

      {/* MAIN */}
      <div className="flex-1">
        {/* Mobile Header Only */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-900 border-b">
          <button onClick={() => setSidebarOpen(true)}>
            ☰
          </button>
          <h1 className="font-semibold">GradLeap</h1>
        </header>

        <main className="p-4 sm:p-6">
          <Outlet context={{ activeType }} />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
