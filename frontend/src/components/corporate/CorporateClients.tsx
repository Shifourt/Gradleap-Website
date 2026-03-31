import React from 'react';
import { m } from 'framer-motion';

export const CorporateClients = () => {
    // Mock partner logos - for production, use specific SVGs or high-quality images
    const logos = [
        "https://ui-avatars.com/api/?name=Tech+Alpha&background=000&color=fff&size=128",
        "https://ui-avatars.com/api/?name=Global+Industries&background=000&color=fff&size=128",
        "https://ui-avatars.com/api/?name=Next+Gen+Dev&background=000&color=fff&size=128",
        "https://ui-avatars.com/api/?name=Sky+Enterprises&background=000&color=fff&size=128",
        "https://ui-avatars.com/api/?name=Focus+Soft&background=000&color=fff&size=128",
        "https://ui-avatars.com/api/?name=Prime+Edge&background=000&color=fff&size=128",
        "https://ui-avatars.com/api/?name=Quantum+Labs&background=000&color=fff&size=128"
    ];

    return (
        <section className="bg-[#E2F5E9] py-12 lg:py-20 overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col items-center text-center mb-10">
                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/60 mb-2">
                        Trusted by industry leaders
                    </p>
                    <h3 className="text-xl lg:text-3xl font-black text-slate-900">Our Partner Clients</h3>
                </div>

                <div className="relative group">
                    {/* Fading Gradients on edges for smooth feel */}
                    <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#E2F5E9] to-transparent z-10 hidden lg:block" />
                    <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#E2F5E9] to-transparent z-10 hidden lg:block" />

                    <m.div 
                        animate={{ x: [0, -1000] }}
                        transition={{ 
                            repeat: Infinity, 
                            duration: 30, 
                            ease: "linear" 
                        }}
                        className="flex items-center gap-16 lg:gap-32 w-max"
                    >
                        {[...logos, ...logos].map((logo, idx) => (
                            <img 
                                key={idx} 
                                src={logo} 
                                alt="Client Logo" 
                                className="h-8 lg:h-12 w-auto grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer"
                            />
                        ))}
                    </m.div>
                </div>
            </div>
        </section>
    );
};
