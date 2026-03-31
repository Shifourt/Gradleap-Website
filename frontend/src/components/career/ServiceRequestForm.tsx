import React, { useState, useEffect } from "react";
import { m } from "framer-motion";
import { User, Mail, MessageSquare, Briefcase, ArrowRight, Sparkles, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import axios from "axios";
import { useNotification } from "../NotificationContext";

type ServiceTypeKey = "cv" | "cover-letter" | "sop" | "video-resume" | "portfolio" | "corporate-training";

interface Props {
  serviceType: ServiceTypeKey;
}

const SERVICE_OPTIONS: { label: string; value: ServiceTypeKey }[] = [
  { label: "Professional CV Writing", value: "cv" },
  { label: "Cover Letter Writing", value: "cover-letter" },
  { label: "Statement of Purpose (SOP)", value: "sop" },
  { label: "Video Resume Creation", value: "video-resume" },
  { label: "Portfolio Development", value: "portfolio" },
  { label: "Corporate Business Training", value: "corporate-training" },
];

const ServiceRequestForm: React.FC<Props> = ({ serviceType: initialServiceType }) => {
  const { showNotification } = useNotification();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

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
    setApiError("");

    try {
      // Safely resolve the base URL
      let baseUrl = import.meta.env.VITE_SERVICES_API_URL || "http://localhost:8000/api";

      // Remove trailing slash if it exists
      if (baseUrl.endsWith('/')) {
        baseUrl = baseUrl.slice(0, -1);
      }

      // If the baseUrl doesn't end with /api (someone accidentally set it to just the host), append it
      if (!baseUrl.endsWith('/api')) {
        baseUrl = `${baseUrl}/api`;
      }

      await axios.post(`${baseUrl}/submit-request/`, {
        service_type: formData.serviceType,
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      });

      setIsSuccess(true);
      showNotification("Request submitted successfully!", "success");
      setFormData({ ...formData, fullName: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Submission failed:", error);
      setApiError("Failed to submit request. Our servers might be down. Please try again later.");
      showNotification("Failed to submit request.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <m.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4 border-2 border-slate-100 dark:border-slate-800"
      >
        <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-full text-green-600 dark:text-green-400">
          <CheckCircle2 size={48} />
        </div>
        <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-widest">Request Received!</h3>
        <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mt-2 px-4">
          Thank you for reaching out. Our team will get back to you shortly regarding your {formData.serviceType.replace(/-/g, ' ')} request.
        </p>
        <m.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsSuccess(false)}
          className="mt-6 px-8 py-3 bg-primary text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-full hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
        >
          Submit Another Request
        </m.button>
      </m.div>
    );
  }

  return (
    <m.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-8 w-full bg-slate-50 dark:bg-slate-900/20 rounded-3xl p-6 md:p-8 border-2 border-slate-100 dark:border-slate-800/50"
    >
      {apiError && (
        <m.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 rounded-2xl flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-xs font-bold uppercase tracking-wider">{apiError}</p>
        </m.div>
      )}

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
            <m.div animate={{ y: [0, 2, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <ArrowRight size={16} className="rotate-90" />
            </m.div>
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
      <m.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        disabled={isSubmitting}
        type="submit"
        className="group relative w-full py-6 bg-primary text-white font-black text-[11px] uppercase tracking-[0.3em] rounded-[2.5rem] transition-all shadow-xl shadow-primary/20 hover:shadow-primary/40 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
      >
        <span className="relative z-10 flex items-center justify-center gap-3">
          {isSubmitting ? (
            <m.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, ease: "linear", duration: 1 }}>
              <Sparkles size={18} />
            </m.div>
          ) : (
            <>Initialize Request <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
          )}
        </span>
        <m.div
          className="absolute inset-0 bg-gradient-to-r from-primary via-blue-400 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
        />
      </m.button>

      <p className="text-[9px] font-bold text-slate-400 text-center uppercase tracking-widest px-10">
        By submitting, you agree to our terms. Our consultants will reach out via the provided phone or email.
      </p>
    </m.form>
  );
};

export default ServiceRequestForm;