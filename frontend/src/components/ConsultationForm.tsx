import React, { useState } from 'react';
import { m } from 'framer-motion';
import { User, Mail, Phone, MessageSquare, Send } from 'lucide-react';
import { useNotification } from './NotificationContext';
import api from '../api/axios';
import { fbEvent } from '../utils/pixel';

const API_URL = import.meta.env.VITE_API_URL;

const ConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showNotification } = useNotification();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Real API Call
      const response = await api.post(`/consultation-request/`, formData);
      
      if (response.status === 201 || response.status === 200) {
        // ⚡️ Meta Pixel: Lead
        fbEvent('Lead', {
          content_name: 'Free Consultation',
          content_category: 'Admissions'
        });

        showNotification("Request Received! Our experts will call you within 24 hours.", "success");
        // Clear form on success
        setFormData({ name: '', email: '', phone: '', message: '' });
      }
    } catch (error: any) {
      console.error("Consultation Error:", error);
      const errorMessage = error.response?.data?.message || "Something went wrong. Please try again.";
      showNotification(errorMessage, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name Input */}
      <div className="relative group">
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2 mb-1 block">Full Name</label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
          <input
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Tanvir Ahmed"
            className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-900 dark:text-white placeholder:text-slate-400 font-medium"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Email */}
        <div className="relative group">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2 mb-1 block">Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@email.com"
              className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-900 dark:text-white placeholder:text-slate-400 font-medium"
            />
          </div>
        </div>

        {/* Phone */}
        <div className="relative group">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2 mb-1 block">Phone</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
            <input
              required
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="017XXXXXXXX"
              className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-900 dark:text-white placeholder:text-slate-400 font-medium"
            />
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="relative group">
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2 mb-1 block">Brief Message</label>
        <div className="relative">
          <MessageSquare className="absolute left-4 top-5 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
          <textarea
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your background or goals..."
            className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-900 dark:text-white placeholder:text-slate-400 font-medium resize-none"
          ></textarea>
        </div>
      </div>

      {/* Submit Button */}
      <m.button
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={isSubmitting}
        className="relative w-full overflow-hidden group bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all hover:shadow-2xl hover:shadow-primary/20 disabled:opacity-70"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              Confirm Registration <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </span>
      </m.button>
    </form>
  );
};

export default ConsultationForm;