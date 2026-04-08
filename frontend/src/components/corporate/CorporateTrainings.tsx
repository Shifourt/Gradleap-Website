import React, { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';

export const CorporateTrainings = () => {
    const [activeTab, setActiveTab] = useState('technical');

    const trainingData = {
        technical: {
            title: "Advanced AI & Software Engineering",
            items: [
                "Generative AI & LLM Integration",
                "Full Stack Development (Node/React/Python)",
                "Cybersecurity Best Practices",
                "Scalable Cloud Infrastructure",
                "Data Science & Predictive Analytics"
            ],
            color: 'bg-emerald-500'
        },
        leadership: {
            title: "Strategic Leadership & Management",
            items: [
                "Executive Communication Skills",
                "Strategic Planning & Execution",
                "Team Building & Conflict Resolution",
                "Change Management Strategies",
                "Leading with Emotional Intelligence"
            ],
            color: 'bg-blue-500'
        },
        softskills: {
            title: "Soft Skills & Corporate Culture",
            items: [
                "Professional Etiquette & Presentation",
                "Critical Thinking & Problem Solving",
                "Effective Time & Stress Management",
                "Remote Work Collaboration",
                "Customer Centric Workflow"
            ],
            color: 'bg-amber-500'
        }
    };

    return (
        <section className="py-16 relative bg-white dark:bg-slate-950 overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="mb-12">
                    <h2 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-4">Trainings we provide</h2>
                    <p className="text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed text-base">
                        Tailored training solutions to build competencies across every facet 
                        of your modern organization.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Selectors Sidebar */}
                    <div className="lg:col-span-4 space-y-2">
                        {Object.entries(trainingData).map(([key, data]) => (
                            <button
                                key={key}
                                onClick={() => setActiveTab(key)}
                                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 group flex items-center justify-between ${
                                    activeTab === key 
                                    ? 'border-primary bg-primary/5 text-primary' 
                                    : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                            >
                                <span className={`text-base font-black tracking-tight ${activeTab === key ? 'text-slate-900 dark:text-white' : ''}`}>
                                    {data.title.split(' & ')[0]}
                                </span>
                                <ArrowUpRight className={`w-4 h-4 transition-transform ${activeTab === key ? 'rotate-45' : 'opacity-0'}`} />
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="lg:col-span-8 bg-slate-50 dark:bg-slate-900/40 p-8 lg:p-10 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                        <AnimatePresence mode="wait">
                            <m.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <div className="space-y-2">
                                    <h3 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white leading-tight">
                                        {trainingData[activeTab as keyof typeof trainingData].title}
                                    </h3>
                                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-base">
                                        Empower your workforce with specific competencies in 
                                        {activeTab === 'technical' ? ' technical innovation.' : activeTab === 'leadership' ? ' strategic management.' : ' cultural excellence.'}
                                    </p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-3">
                                    {trainingData[activeTab as keyof typeof trainingData].items.map((item, idx) => (
                                        <div key={idx} className="p-4 rounded-xl bg-white dark:bg-slate-800 flex items-start gap-3 border border-slate-100 dark:border-slate-700 shadow-sm">
                                            <div className="w-5 h-5 rounded bg-primary/10 flex items-center justify-center text-primary mt-0.5">
                                                <CheckCircle2 size={14} />
                                            </div>
                                            <span className="text-slate-700 dark:text-slate-200 font-bold text-sm leading-tight">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </m.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};
