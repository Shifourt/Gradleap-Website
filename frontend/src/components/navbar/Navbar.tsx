import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';
import { ShoppingCart } from 'lucide-react'; // Added
import { m, AnimatePresence } from 'framer-motion'; // Added

import NavLogo from './NavLogo';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';
import ThemeToggle from './ThemeToggle';
import NavAuth from './NavAuth';
const CartSidebar = lazy(() => import('../CartSidebar')); // Import your new sidebar
import { useCartStore } from '../../store/useCartStore'; // Import Zustand store

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const [active, setActive] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // Zustand Cart State
  const setIsOpen = useCartStore((state) => state.setIsOpen);
  const cart = useCartStore((state) => state.cart);
  const fetchCart = useCartStore((state) => state.fetchCart);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated, fetchCart]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActive(null);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <nav
      ref={navRef}
      className="
        sticky top-0 z-50 py-2
        bg-white dark:bg-slate-950
        border-b border-slate-200 dark:border-slate-800
        transition-colors duration-300
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* --- LEFT SIDE: Logo + Explore + Search --- */}
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0">
              <NavLogo />
            </div>

            <div className="hidden lg:block">
              <DesktopNav active={active} setActive={setActive} />
            </div>
          </div>

          {/* --- RIGHT SIDE: Auth + Actions --- */}
          <div className="flex items-center gap-4">
            
            {/* Login / Join Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <NavAuth />
            </div>

            {/* Divider */}
            <div className="hidden lg:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

            {/* Actions: Cart, Theme & Mobile Menu */}
            <div className="flex items-center gap-2 lg:gap-3">
              
              {/* --- CART TRIGGER BUTTON --- */}
              <button 
                onClick={() => setIsOpen(true)}
                className="relative p-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-all active:scale-90 group"
              >
                <ShoppingCart size={20} strokeWidth={2.5} />
                <AnimatePresence>
                  {cart.length > 0 && (
                    <m.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-1.5 right-1.5 bg-primary text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full border-2 border-white dark:border-slate-950 shadow-sm"
                    >
                      {cart.length}
                    </m.span>
                  )}
                </AnimatePresence>
              </button>

              <ThemeToggle />
              
              <MobileNav
                open={mobileOpen}
                setOpen={setMobileOpen}
                user={user}
                isAuthenticated={isAuthenticated}
                onLogout={handleLogout}
              />
            </div>
          </div>

        </div>
      </div>

      {/* --- CART SIDEBAR COMPONENT (Lazy Loaded) --- */}
      <Suspense fallback={null}>
        <CartSidebar />
      </Suspense>
    </nav>
  );
};

export default Navbar;