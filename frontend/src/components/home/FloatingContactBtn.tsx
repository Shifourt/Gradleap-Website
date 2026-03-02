import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareText, ArrowDown } from 'lucide-react';

const FloatingContactBtn = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScrollVisibility = () => {
      const contactSection = document.getElementById('contact-section');
      if (contactSection) {
        const rect = contactSection.getBoundingClientRect();
        const isContactVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        setIsVisible(!isContactVisible);
      }
    };

    window.addEventListener('scroll', handleScrollVisibility);
    handleScrollVisibility();
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToContact}
          // Positioned above the search button (bottom-8 + height + gap)
          className="fixed bottom-24 md:bottom-8 right-8 z-50 group"
        >
          <div className="relative flex items-center justify-center w-14 h-14 bg-primary text-white rounded-full shadow-2xl shadow-blue-600/40 border border-white/20 backdrop-blur-sm overflow-hidden transition-all duration-300 group-hover:w-40">
            
            <div className="absolute transition-opacity duration-300 group-hover:opacity-0">
              <MessageSquareText size={24} fill="currentColor" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-primary"></span>
              </span>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap px-4">
              <span className="text-[10px] font-black uppercase tracking-widest">Book Call</span>
              <ArrowDown size={14} className="animate-bounce" />
            </div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default FloatingContactBtn;