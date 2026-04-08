import React from 'react';
import { m } from 'framer-motion';
import ServiceRequestForm from '../career/ServiceRequestForm';
import { MessageSquare, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

export const CorporateBooking = () => {
    return (
        <section id="book-callback" className="py-16 lg:py-20 dark:bg-slate-950/80 relative">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl lg:text-5xl font-black mb-6">
                            Ready to Grow Your <br />
                            <span className="text-slate-900">Business?</span>
                        </h2>
                        <p className="text-slate-900 text-base leading-relaxed mb-8 max-w-lg">
                            Schedule a free consultation call to identify the right training path for your team.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <div className="flex items-center gap-2">
                                <Phone size={16} className="text-slate-900" />
                                <span className="text-xs font-bold text-slate-700">+880 1805 047456</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail size={16} className="text-slate-900" />
                                <span className="text-xs font-bold text-slate-700">contact@gradleap.com</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800">
                        <div className="mb-6">
                            <h3 className="text-xl font-black text-slate-900 dark:text-white">Book Your Call</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500">We will get back to you within 24 hours.</p>
                        </div>
                        <ServiceRequestForm serviceType="corporate-training" />
                    </div>
                </div>
            </div>
        </section>
    );
};
