import React from 'react';
import { m } from 'framer-motion';

export const CorporateHowItWorks = () => {
    const steps = [
        {
            num: "01",
            title: "Analysis & Discovery",
            description: "We analyze your workforce's current skill landscape and define the specific training needs for your team.",
            color: 'bg-emerald-50'
        },
        {
            num: "02",
            title: "Project Design",
            description: "Experienced industry veterans design a tailored curriculum focused on your organization's unique challenges.",
            color: 'bg-amber-50'
        },
        {
            num: "03",
            title: "Execution & Training",
            description: "Engaging training sessions, either virtual or onsite, led by expert corporate mentors with practical experience.",
            color: 'bg-blue-50'
        },
        {
            num: "04",
            title: "Efficiency Improved",
            description: "Continued post-training assessment to ensure that the learning is directly reflected in increased productivity.",
            color: 'bg-primary/5'
        }
    ];

    return (
        <section className="py-16 relative bg-white dark:bg-slate-950 overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="mb-12">
                    <h2 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-4">How It Works</h2>
                    <p className="text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed text-base">
                        A structured approach to ensure your team's transformation 
                        is measurable and impactful.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {steps.map((step, idx) => (
                        <m.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col bg-slate-50 dark:bg-slate-900/40 group hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300`}
                        >
                            <span className="text-2xl font-black text-primary/20 mb-4 group-hover:text-primary transition-colors">
                                {step.num}
                            </span>
                            
                            <h4 className="text-lg font-black text-slate-900 dark:text-white mb-2 leading-tight">
                                {step.title}
                            </h4>
                            
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                {step.description}
                            </p>
                        </m.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
