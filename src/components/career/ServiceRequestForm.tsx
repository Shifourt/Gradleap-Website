import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Mail, MessageSquare, Briefcase, ArrowRight, Sparkles, Phone } from "lucide-react";
import { useNotification } from "../NotificationContext";

type ServiceTypeKey = "cv" | "cover-letter" | "sop" | "video-resume" | "portfolio";

interface Props {
  serviceType: ServiceTypeKey;
}

const SERVICE_OPTIONS: { label: string; value: ServiceTypeKey }[] = [
  { label: "Professional CV Writing", value: "cv" },
  { label: "Cover Letter Writing", value: "cover-letter" },
  { label: "Statement of Purpose (SOP)", value: "sop" },
  { label: "Video Resume Creation", value: "video-resume" },
  { label: "Portfolio Development", value: "portfolio" },
];

const ServiceRequestForm: React.FC<Props> = ({ serviceType: initialServiceType }) => {
  const { showNotification } = useNotification();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    serviceType: initialServiceType,
    fullName: "",
    email: "",
    phone: "", // New Field Added
    message: "",
  });

  useEffect(() => {
    setFormData((prev) => ({ ...prev, serviceType: initialServiceType }));
  }, [initialServiceType]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log("SERVICE REQUEST:", formData);
    showNotification("Request submitted! Our team will contact you shortly.", "success");
    
    setIsSubmitting(false);
    // Reset Form
    setFormData({ ...formData, fullName: "", email: "", phone: "", message: "" });
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-8 w-full"
    >
      {/* 1. SERVICE SELECTION */}
      <div className="relative group">
        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-5 mb-3 block">
          Select Service
        </label>
        <div className="relative">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
            <Briefcase size={18} />
          </div>
          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            className="w-full pl-16 pr-12 py-5 rounded-[2rem] bg-white dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-800 focus:border-primary outline-none transition-all appearance-none cursor-pointer text-slate-900 dark:text-white font-bold text-sm"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value} className="dark:bg-slate-900">
                {option.label}
              </option>
            ))}
          </select>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            <motion.div animate={{ y: [0, 2, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                <ArrowRight size={16} className="rotate-90" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* 2. USER DETAILS GRID */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="relative">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-5 mb-3 block">
            Full Name
          </label>
          <div className="relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
              <User size={18} />
            </div>
            <input
              required
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full pl-16 pr-6 py-5 rounded-[2rem] bg-white dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:bg-white dark:focus:bg-slate-800 outline-none transition-all text-sm font-bold dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600"
            />
          </div>
        </div>

        {/* Email Address */}
        <div className="relative">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-5 mb-3 block">
            Email Address
          </label>
          <div className="relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
              <Mail size={18} />
            </div>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@email.com"
              className="w-full pl-16 pr-6 py-5 rounded-[2rem] bg-white dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:bg-white dark:focus:bg-slate-800 outline-none transition-all text-sm font-bold dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600"
            />
          </div>
        </div>
      </div>

      {/* 3. PHONE FIELD (New Addition) */}
      <div className="relative">
        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-5 mb-3 block">
          WhatsApp / Phone Number
        </label>
        <div className="relative group">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
            <Phone size={18} />
          </div>
          <input
            required
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+880 1XXX XXXXXX"
            className="w-full pl-16 pr-6 py-5 rounded-[2rem] bg-white dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:bg-white dark:focus:bg-slate-800 outline-none transition-all text-sm font-bold dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600"
          />
        </div>
      </div>

      {/* 4. MESSAGE AREA */}
      <div className="relative">
        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-5 mb-3 block">
          Specific Requirements
        </label>
        <div className="relative group">
          <div className="absolute left-6 top-7 text-slate-400 group-focus-within:text-primary transition-colors">
            <MessageSquare size={18} />
          </div>
          <textarea
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your goals or specific deadlines..."
            className="w-full pl-16 pr-6 py-6 rounded-[2.5rem] bg-white dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:bg-white dark:focus:bg-slate-800 outline-none transition-all text-sm font-bold dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 resize-none"
          />
        </div>
      </div>

      {/* 5. SUBMIT BUTTON */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        disabled={isSubmitting}
        type="submit"
        className="group relative w-full py-6 bg-primary text-white font-black text-[11px] uppercase tracking-[0.3em] rounded-[2.5rem] transition-all shadow-xl shadow-primary/20 hover:shadow-primary/40 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
      >
        <span className="relative z-10 flex items-center justify-center gap-3">
          {isSubmitting ? (
             <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, ease: "linear", duration: 1 }}>
                <Sparkles size={18} />
             </motion.div>
          ) : (
             <>Initialize Request <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
          )}
        </span>
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-primary via-blue-400 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
        />
      </motion.button>

      <p className="text-[9px] font-bold text-slate-400 text-center uppercase tracking-widest px-10">
        By submitting, you agree to our terms. Our consultants will reach out via the provided phone or email.
      </p>
    </motion.form>
  );
};

export default ServiceRequestForm;