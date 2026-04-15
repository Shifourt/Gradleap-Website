import React, { useState } from 'react';
import { m } from 'framer-motion';
import { User, Mail, Phone, MessageSquare, Send, ShieldCheck } from 'lucide-react';
import { useNotification } from './NotificationContext';
import api from '../api/axios';
import { fbEvent } from '../utils/pixel';

const ConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { showNotification } = useNotification();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // With our axios interceptor, 'response' is actually the data object (e.g. {id: 123, ...})
      const response: any = await api.post(`/consultation-request/`, formData);
      
      // If we got here without throwing, it's a success in our axios setup
      fbEvent('Lead', {
        content_name: 'Free Consultation',
        content_category: 'Admissions'
      });

      setIsSuccess(true);
      showNotification("Request Received!", "success");
      // Form fields are cleared in the 'Send Another Request' button handler
    } catch (error: any) {
      console.error("Consultation Error:", error);
      // errors are already handled/notified by axios interceptor but we keep this for local logging
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSuccess) {
    return (
      <m.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-10 space-y-6"
      >
        <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/20 shadow-lg shadow-emerald-500/10">
          <m.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <ShieldCheck size={40} />
          </m.div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">Slot Secured!</h3>
          <p className="text-slate-500 dark:text-slate-400 font-medium max-w-[280px] mx-auto text-sm">
            Thank you, <span className="text-primary font-bold">{formData.name.split(' ')[0]}</span>. Our senior counsellor will call you on <span className="font-bold text-slate-900 dark:text-white">{formData.phone}</span> within 24 hours.
          </p>
        </div>

        <m.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setFormData({ name: '', email: '', phone: '', message: '' });
            setIsSuccess(false);
          }}
          className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors decoration-primary underline-offset-4 hover:underline"
        >
          Send Another Request
        </m.button>
      </m.div>
    );
  }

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