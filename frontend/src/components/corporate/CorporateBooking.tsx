import React from 'react';
import { m } from 'framer-motion';
import ServiceRequestForm from '../career/ServiceRequestForm';
import { MessageSquare, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

export const CorporateBooking = () => {
    return (
        <section id="book-callback" className="py-24 lg:py-32 bg-slate-950 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(17,158,113,0.1),transparent_50%)]" />
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.1),transparent_50%)]" />

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    
                    {/* Text Side */}
                    <div className="flex flex-col">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary mb-8 w-fit">
                            <span className="text-[10px] font-black uppercase tracking-widest">Connect With Us</span>
                        </div>
                        
                        <h2 className="text-4xl lg:text-6xl font-black text-white mb-8 leading-tight">
                            Ready to Grow <br />
                            Your Business? <br />
                            <span className="text-primary">Let's Start!</span>
                        </h2>
                        
                        <p className="text-slate-400 text-lg leading-relaxed mb-12 max-w-lg">
                            Schedule a free consultation call with our corporate experts. 
                            We'll help you identify the right training path for your team 
                            and provide a custom roadmap for success.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: Clock, title: "Quick Response", text: "Within 24 business hours" },
                                { icon: ShieldCheck, title: "Expert Guidance", text: "Certified career consultants" },
                                { icon: MessageSquare, title: "Custom Roadmap", text: "Tailored to your team's needs" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        <item.icon size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-black text-white uppercase tracking-wider">{item.title}</h4>
                                        <p className="text-xs text-slate-500">{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-16 pt-12 border-t border-white/5 flex flex-wrap gap-8">
                            <div className="flex items-center gap-3">
                                <Phone size={18} className="text-primary" />
                                <span className="text-sm font-bold text-slate-300">+880 1XXX XXXXXX</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail size={18} className="text-primary" />
                                <span className="text-sm font-bold text-slate-300">corporate@gradleap.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="relative">
                        <m.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-white p-2 rounded-[3.5rem] shadow-2xl shadow-black/40"
                        >
                            <div className="bg-slate-50 p-8 lg:p-12 rounded-[3rem] border border-slate-100">
                                <div className="mb-10">
                                    <h3 className="text-2xl font-black text-slate-900 mb-2">Book Your Call</h3>
                                </div>
                                <ServiceRequestForm serviceType="corporate-training" />
                            </div>
                        </m.div>
                        
                        {/* Decorative background blur */}
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10" />
                    </div>
                </div>
            </div>
        </section>
    );
};
