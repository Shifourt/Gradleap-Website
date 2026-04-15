import React from 'react';
import { m } from 'framer-motion';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import ConsultationForm from '../ConsultationForm';

const ContactSection = () => {
  return (
    <section id="contact-section" className="py-24 relative overflow-hidden">
      {/* Subtle Brand Accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* --- Left Column: Minimal Info (Spans 5) --- */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <m.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6"
              >
                <MessageCircle size={12} /> Contact Hub
              </m.div>
              
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tight leading-[0.95]">
                Let’s talk <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-primary to-purple-500">Ambition.</span>
              </h2>
              
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed max-w-md">
                Have a question about a course or your global application? Our experts are one message away.
              </p>
            </div>

            {/* Contact Details List */}
            <div className="space-y-8">
              <div className="group flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Call Support</p>
                  <p className="text-slate-900 dark:text-white font-bold">+880 1842 147978</p>
                  <p className="text-slate-900 dark:text-white font-bold">+880 1805 047456</p>
                </div>
              </div>

              <div className="group flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Email Inquiry</p>
                  <p className="text-slate-900 dark:text-white font-bold">gradleapbd@gmail.com</p>
                </div>
              </div>

              <div className="group flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Visit Office</p>
                  <p className="text-slate-900 dark:text-white font-bold leading-tight">DIT Road, East Rampura, <br/> Rampura, Dhaka-1219</p>
                </div>
              </div>
            </div>

            {/* Live Support Badge */}
            <div className="pt-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                 <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                 </span>
                 <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-tighter">Experts online now: Average response 15m</span>
              </div>
            </div>
          </div>

          {/* --- Right Column: The "Floating" Form (Spans 7) --- */}
          <div className="lg:col-span-7 relative">
            <m.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative z-10 p-8 md:p-12 rounded-[3rem] dark:shadow-none"
            > 
              <ConsultationForm />
            </m.div>
            
            {/* Background Blob for Depth */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-0" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;