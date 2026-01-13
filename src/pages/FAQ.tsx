import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Search, MessageCircle, ArrowRight, HelpCircle, Shield, CreditCard, Clock } from "lucide-react";

const FAQ_CATEGORIES = [
  { id: 'general', label: 'General', icon: HelpCircle },
  { id: 'process', label: 'Process', icon: Clock },
  { id: 'pricing', label: 'Pricing', icon: CreditCard },
  { id: 'security', label: 'Privacy', icon: Shield },
];

const FAQ_DATA = [
  {
    category: 'general',
    question: "How does the executive branding process work?",
    answer: "We start with a deep-dive strategy session to uncover your unique value proposition. From there, our design and strategy teams craft a cohesive narrative across your CV, LinkedIn, and personal portfolio."
  },
  {
    category: 'process',
    question: "What is the typical turnaround time?",
    answer: "Most individual services (like CV Revamps) take 5-7 business days. Full executive branding suites typically span 2-3 weeks to ensure every detail is refined to perfection."
  },
  {
    category: 'pricing',
    question: "Do you offer custom packages?",
    answer: "Absolutely. While we have standard tiers, we frequently build bespoke strategies for C-suite executives and entrepreneurs with unique positioning needs."
  },
  // Add more items as needed
];

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('general');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = FAQ_DATA.filter(faq => 
    faq.category === activeCategory && 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative bg-white dark:bg-[#020617] min-h-screen pt-32 pb-40 transition-colors">
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-0 w-[30%] h-[30%] bg-blue-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4 block"
          >
            Support Center
          </motion.span>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight dark:text-white mb-8">
            Common <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-primary">Inquiries.</span>
          </h1>
          
          {/* Interactive Search Bar */}
          <div className="max-w-xl mx-auto relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search your question..."
              className="w-full pl-14 pr-6 py-5 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 focus:border-primary outline-none transition-all text-slate-800 dark:text-white"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar Categories */}
          <div className="lg:w-1/4 flex lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setExpandedIndex(null); }}
                className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm transition-all whitespace-nowrap ${
                  activeCategory === cat.id 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                }`}
              >
                <cat.icon size={18} />
                {cat.label}
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="lg:w-3/4 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {filteredFaqs.map((faq, idx) => (
                  <div 
                    key={idx}
                    className="group rounded-3xl border border-slate-200 dark:border-slate-800/60 overflow-hidden bg-white dark:bg-slate-900/20 hover:border-primary/30 transition-colors"
                  >
                    <button
                      onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-6 lg:p-8 text-left"
                    >
                      <span className="text-lg font-bold text-slate-800 dark:text-slate-100 pr-8">
                        {faq.question}
                      </span>
                      <div className={`p-2 rounded-full transition-all ${expandedIndex === idx ? "bg-primary text-white rotate-180" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`}>
                        {expandedIndex === idx ? <Minus size={18} /> : <Plus size={18} />}
                      </div>
                    </button>
                    
                    <AnimatePresence>
                      {expandedIndex === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-6 lg:px-8 pb-8"
                        >
                          <p className="text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* CTA Footer */}
            <div className="mt-12 p-8 rounded-[2.5rem] bg-gradient-to-br from-primary to-blue-700 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold">Still have questions?</h4>
                  <p className="text-white/70 text-sm">We're here to help you lead with clarity.</p>
                </div>
              </div>
              <button className="px-8 py-4 bg-white text-primary rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors flex items-center gap-2">
                Contact Strategy Team <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;