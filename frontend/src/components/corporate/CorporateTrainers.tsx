import React, { useEffect, useState } from 'react';
import { m } from 'framer-motion';
import { instructorService } from '../../api/instructorService';
import { Instructor } from '../../utils/adminTypes';
import { Award, Briefcase, GraduationCap } from 'lucide-react';

export const CorporateTrainers = () => {
    const [trainers, setTrainers] = useState<Instructor[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTrainers = async () => {
        try {
            setLoading(true);
            const allInstructors = await instructorService.getInstructors();
            
            // Filter: Corporate Coach and Lead Instructor & Corporate Coach
            const filtered = allInstructors.filter((ins: Instructor) => 
                ins.designation === 'Corporate Coach' || 
                ins.designation === 'Lead Instructor & Corporate Coach'
            );
            
            setTrainers(filtered);
        } catch (error) {
            console.error("Failed to fetch trainers:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTrainers();
    }, []);

    if (loading) return (
        <section className="py-24 bg-white text-center">
            <div className="animate-pulse flex flex-col items-center">
                <div className="w-12 h-12 bg-slate-100 rounded-full mb-4" />
                <div className="h-4 w-48 bg-slate-100 rounded-full" />
            </div>
        </section>
    );

    if (trainers.length === 0) return null;

    return (
        <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="flex flex-col lg:flex-row items-end justify-between gap-8 mb-16 lg:mb-24">
                    <div className="max-w-2xl text-left">
                        <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/10 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">Mentorship Experts</span>
                        <h2 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6 leading-tight">Meet Our <span className="text-primary">Trainers</span></h2>
                        <p className="text-slate-500 leading-relaxed text-lg max-w-xl">
                            Our corporate trainers are seasoned industry veterans with deep 
                            domain expertise and pedagogical certifications.
                        </p>
                    </div>
                    <div className="flex items-center gap-6 pb-2">
                        <div className="text-center">
                            <p className="text-3xl font-black text-primary">15+</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Industry Vetrans</p>
                        </div>
                        <div className="w-px h-12 bg-slate-100" />
                        <div className="text-center">
                            <p className="text-3xl font-black text-slate-900">100%</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Satisfactory Reviews</p>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {trainers.map((trainer, idx) => (
                        <m.div
                            key={trainer.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group flex flex-col h-full bg-slate-50 rounded-[3rem] border-2 border-white shadow-2xl shadow-slate-200/50 hover:bg-white hover:border-primary/20 transition-all duration-500 p-8"
                        >
                            <div className="flex items-start gap-6 mb-8">
                                <div className="relative">
                                    <div className="w-24 h-24 rounded-[2rem] overflow-hidden border-4 border-white shadow-lg relative z-10 group-hover:scale-105 transition-transform duration-500">
                                        <img 
                                            src={trainer.photo as string || "https://ui-avatars.com/api/?name=" + trainer.name} 
                                            alt={trainer.name} 
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="absolute -right-2 -bottom-2 w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center z-20 shadow-lg group-hover:rotate-12 transition-transform">
                                        <Award size={14} fill="currentColor" />
                                    </div>
                                </div>
                                <div className="pt-2">
                                    <h4 className="text-xl font-black text-slate-900 leading-tight mb-1">{trainer.name}</h4>
                                    <p className="text-[11px] font-black text-primary uppercase tracking-widest leading-none mb-3">{trainer.designation}</p>
                                    <div className="flex items-center gap-1.5 text-slate-400">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        <span className="text-[10px] font-bold uppercase tracking-wider">Top Consultant</span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-sm text-slate-500 leading-relaxed italic mb-8 flex-grow">
                                "{trainer.about || trainer.bio || 'Industry veteran with extensive experience in leading corporate transformations and technical implementations.'}"
                            </p>

                            <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
                                <div className="flex items-center gap-2.5">
                                    <div className="p-2 bg-white rounded-xl text-slate-400 group-hover:text-primary transition-colors">
                                        <Briefcase size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1 tracking-tight">Experience</p>
                                        <p className="text-xs font-black text-slate-900 tracking-tight">8+ Years</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <div className="p-2 bg-white rounded-xl text-slate-400 group-hover:text-primary transition-colors">
                                        <GraduationCap size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1 tracking-tight">Focus</p>
                                        <p className="text-xs font-black text-slate-900 tracking-tight">Corporate Leadership</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 flex items-center gap-2">
                                <div className="h-1 flex-1 bg-slate-100 rounded-full overflow-hidden">
                                    <m.div 
                                        initial={{ width: 0 }} 
                                        whileInView={{ width: '95%' }} 
                                        className="h-full bg-primary" 
                                    />
                                </div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expertise 95%</span>
                            </div>
                        </m.div>
                    ))}
                </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl -z-10" />
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 opacity-50" />
        </section>
    );
};
