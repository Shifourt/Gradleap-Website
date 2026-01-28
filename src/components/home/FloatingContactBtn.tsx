import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom'; // Import Portal
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareText, ArrowDown } from 'lucide-react';

const FloatingContactBtn = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // Ensure we are on the client
    const handleScrollVisibility = () => {
      const contactSection = document.getElementById('contact-section');
      if (contactSection) {
        const rect = contactSection.getBoundingClientRect();
        // Hide button when the contact section enters the viewport
        setIsVisible(rect.top > window.innerHeight - 100);
      }
    };

    window.addEventListener('scroll', handleScrollVisibility, { passive: true });
    handleScrollVisibility();
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  // Prevent SSR errors
  if (!mounted) return null;

  const scrollToContact = () => {
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const buttonJSX = (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToContact}
          // fixed position with extremely high z-index
          className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[99999] group focus:outline-none"
        >
          <div className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-blue-600 text-white rounded-full shadow-2xl border border-white/20 backdrop-blur-sm overflow-hidden transition-all duration-300 group-hover:w-44 md:group-hover:w-48">
            <div className="absolute transition-opacity duration-300 group-hover:opacity-0">
              <MessageSquareText size={28} fill="currentColor" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-blue-600"></span>
              </span>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap px-4">
              <span className="text-xs font-black uppercase tracking-widest">Book Call</span>
              <ArrowDown size={16} className="animate-bounce" />
            </div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );

  // Teleport the button to the end of the <body>
  return createPortal(buttonJSX, document.body);
};

export default FloatingContactBtn;