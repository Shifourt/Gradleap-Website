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
        <section className="py-24 relative bg-white overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">Domain Selection</span>
                    <h2 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6">Trainings we provide</h2>
                    <p className="text-slate-500 max-w-2xl leading-relaxed text-lg">
                        Tailored training solutions to build competencies across every facet 
                        of your modern organization.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
                    {/* Selectors Sidebar */}
                    <div className="lg:col-span-4 space-y-3">
                        {Object.entries(trainingData).map(([key, data]) => (
                            <button
                                key={key}
                                onClick={() => setActiveTab(key)}
                                className={`w-full text-left p-6 rounded-[2rem] border-2 transition-all duration-300 group flex items-center justify-between ${
                                    activeTab === key 
                                    ? 'border-primary bg-primary/5 text-primary' 
                                    : 'border-transparent bg-slate-50 text-slate-400 hover:bg-slate-100'
                                }`}
                            >
                                <span className={`text-lg font-black tracking-tight ${activeTab === key ? 'text-slate-900' : ''}`}>
                                    {data.title.split(' & ')[0]}
                                </span>
                                <ArrowUpRight className={`w-5 h-5 transition-transform ${activeTab === key ? 'rotate-45' : 'opacity-0'}`} />
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="lg:col-span-8 bg-slate-950 p-10 lg:p-14 rounded-[3rem] shadow-2xl shadow-slate-900/10">
                        <AnimatePresence mode="wait">
                            <m.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4 }}
                                className="space-y-8"
                            >
                                <div className="space-y-4">
                                    <h3 className="text-3xl lg:text-4xl font-black text-white leading-tight">
                                        {trainingData[activeTab as keyof typeof trainingData].title}
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed text-lg">
                                        Empower your workforce with specific competencies in 
                                        {activeTab === 'technical' ? ' technical innovation.' : activeTab === 'leadership' ? ' strategic management.' : ' cultural excellence.'}
                                    </p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    {trainingData[activeTab as keyof typeof trainingData].items.map((item, idx) => (
                                        <div key={idx} className="p-5 rounded-2xl bg-white/5 flex items-start gap-4 group hover:bg-white/10 transition-all border border-white/5">
                                            <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center text-primary mt-0.5">
                                                <CheckCircle2 size={16} />
                                            </div>
                                            <span className="text-white font-bold text-sm lg:text-base leading-tight">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex -space-x-3">
                                        {[1,2,3,4].map(idx => (
                                            <img key={idx} src={`https://i.pravatar.cc/100?u=${idx + activeTab}`} alt="" className="w-10 h-10 rounded-full border-4 border-slate-950" />
                                        ))}
                                        <div className="w-10 h-10 rounded-full bg-primary border-4 border-slate-950 flex items-center justify-center text-[10px] font-black text-white">12+</div>
                                    </div>
                                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Industry Expert Trainers</p>
                                </div>
                            </m.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};
