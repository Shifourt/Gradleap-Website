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
        // Check if contact section is visible in the viewport
        const isContactVisible = (
          rect.top < window.innerHeight && 
          rect.bottom >= 0
        );
        
        // If Contact Section is visible, HIDE the button. Otherwise, SHOW it.
        setIsVisible(!isContactVisible);
      }
    };

    // Attach listener
    window.addEventListener('scroll', handleScrollVisibility);
    // Initial check
    handleScrollVisibility();

    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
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
          className="fixed bottom-8 right-8 z-50 group"
        >
          {/* Main Button Container */}
          <div className="relative flex items-center justify-center w-16 h-16 bg-primary text-white rounded-full shadow-2xl shadow-primary/40 border border-white/20 backdrop-blur-sm overflow-hidden transition-all duration-300 group-hover:w-48">
            
            {/* Icon State (Visible when not hovered) */}
            <div className="absolute transition-opacity duration-300 group-hover:opacity-0">
              <MessageSquareText size={28} fill="currentColor" className="text-white" />
              {/* Ping Effect */}
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-primary"></span>
              </span>
            </div>

            {/* Hover State (Text + Arrow) */}
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pl-4 pr-6">
              <span className="text-xs font-black uppercase tracking-widest">Book Call</span>
              <ArrowDown size={16} className="animate-bounce" />
            </div>

          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default FloatingContactBtn;