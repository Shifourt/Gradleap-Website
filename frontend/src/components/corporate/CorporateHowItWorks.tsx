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
        <section className="py-24 relative bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="flex flex-col items-center text-center mb-16 lg:mb-24">
                    <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/10 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">The Process</span>
                    <h2 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6">How It <span className="text-primary">Works</span></h2>
                    <p className="text-slate-500 max-w-2xl leading-relaxed text-lg">
                        A structured methodological approach to ensure your team's transformation 
                        is measurable, impactful, and sustainable.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    {steps.map((step, idx) => (
                        <m.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`p-10 rounded-[3rem] border-2 border-white shadow-2xl shadow-slate-200/50 flex flex-col group hover:bg-white transition-all duration-500 ${step.color}`}
                        >
                            <span className="text-4xl font-black text-slate-200 group-hover:text-primary/20 transition-colors mb-12">
                                {step.num}
                            </span>
                            
                            <h4 className="text-xl lg:text-2xl font-black text-slate-900 mb-4 leading-tight">
                                {step.title}
                            </h4>
                            
                            <p className="text-sm text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors">
                                {step.description}
                            </p>
                        </m.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
