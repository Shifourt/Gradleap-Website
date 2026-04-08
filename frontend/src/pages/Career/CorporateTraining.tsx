import React, { useEffect } from 'react';
import { m, useScroll, useSpring } from 'framer-motion';
import { CorporateHero } from '../../components/corporate/CorporateHero';
import { CorporateTrainings } from '../../components/corporate/CorporateTrainings';
import { CorporateHowItWorks } from '../../components/corporate/CorporateHowItWorks';
import { CorporateTrainers } from '../../components/corporate/CorporateTrainers';
import { CorporateBooking } from '../../components/corporate/CorporateBooking';

const CorporateTraining = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="relative bg-white dark:bg-slate-950 font-sans overflow-x-hidden selection:bg-primary/30">
            {/* Scroll Progress Indicator */}
            <m.div
                className="fixed top-0 left-0 right-0 h-1.5 bg-primary z-[100] origin-left"
                style={{ scaleX }}
            />

            {/* Render Modular Sections */}
            <main className="flex flex-col">
                <CorporateHero />
                <CorporateTrainings />
                <CorporateHowItWorks />
                <CorporateTrainers />

                {/* --- What We Offer Section: Cards style from the image --- */}
                <section className="py-24 bg-slate-50 dark:bg-slate-900/10 relative overflow-hidden">
                    <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
                        <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/10 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">Service Range</span>
                        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">What We <span className="text-primary">Offer</span></h2>
                        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto mb-16 lg:mb-24 leading-relaxed">
                            Solutions designed to be flexible, scalable, and directly
                            impactful to your organization's unique requirements.
                        </p>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { title: "Onsite Training", text: "Interactive physical training sessions led by our expert mentors in your office premises." },
                                { title: "Online Live Training", text: "Real-time, virtual instructor-led interactive sessions accessible from anywhere in the world." },
                                { title: "Blended Learning", text: "A mix of self-paced learning resources and live mentor check-ins for the best outcomes." },
                                { title: "Custom Programs", text: "Tailored training curriculum designed specifically for your organization's unique stack." }
                            ].map((offer, idx) => (
                                <m.div
                                    key={idx}
                                    whileHover={{ y: -8 }}
                                    className="p-8 bg-white dark:bg-slate-900/50 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 flex flex-col items-center group transition-all"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                                        <div className="font-black text-lg">0{idx + 1}</div>
                                    </div>
                                    <h4 className="text-lg font-black text-slate-900 dark:text-white mb-3">{offer.title}</h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{offer.text}</p>
                                </m.div>
                            ))}
                        </div>
                    </div>
                </section>

                <CorporateBooking />
            </main>

            {/* CTA Sticky Side (Optional Premium UX) */}
            <div className="fixed right-6 bottom-6 flex flex-col gap-2 z-50">
                <m.a
                    href="#book-callback"
                    whileHover={{ scale: 1.05 }}
                    className="p-4 bg-primary text-white rounded-2xl shadow-2xl flex items-center gap-3 font-black text-[10px] uppercase tracking-widest"
                >
                    Inquiry Now
                </m.a>
            </div>
        </div>
    );
};

export default CorporateTraining;
