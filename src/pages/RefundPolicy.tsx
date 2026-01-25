import React from 'react';
import { motion } from 'framer-motion';
import { 
  RefreshCcw, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  PhoneCall, 
  Mail,
  ArrowRight,
  AlertCircle,
  FileLock
} from 'lucide-react';

const RefundPolicy = () => {
  const lastUpdated = "January 2026";

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* --- HERO HEADER --- */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6"
          >
            <RefreshCcw size={12} className="animate-spin-slow" /> Consumer Protection
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-6 leading-none">
            Cancellation & <br /><span className="text-primary italic">Refunds.</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto text-lg leading-relaxed">
            We value your trust. Our policy is designed to be fair, transparent, and aligned with your learning journey at GradLeap.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
             <span>Last Updated: {lastUpdated}</span>
             <span className="w-1 h-1 rounded-full bg-slate-300" />
             <span>Official Policy v2.0</span>
          </div>
        </div>

        {/* --- QUICK ACTION BOX --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
            {[
                { icon: <Clock className="text-primary" />, title: "48-Hour Window", desc: "Request within 2 days of purchase" },
                { icon: <CheckCircle2 className="text-primary" />, title: "7-14 Days", desc: "Processing time for approved refunds" },
                { icon: <PhoneCall className="text-primary" />, title: "24/7 Support", desc: "Always here to help you" },
            ].map((item, i) => (
                <div key={i} className="p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 text-center group hover:border-primary/30 transition-all">
                    <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 shadow-sm flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        {item.icon}
                    </div>
                    <h3 className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-widest mb-2">{item.title}</h3>
                    <p className="text-xs text-slate-500 font-medium">{item.desc}</p>
                </div>
            ))}
        </div>

        {/* --- MAIN CONTENT --- */}
        <div className="space-y-24">
            
            {/* Definition Section */}
            <section>
                <div className="flex items-center gap-4 mb-8">
                    <HelpCircle className="text-primary" size={28} />
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight italic uppercase">What is a Refund?</h2>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-[1.8] text-lg">
                    A refund may be granted when a learner is unable to access the program due to <span className="text-slate-900 dark:text-white font-bold underline decoration-primary/30">technical issues</span>, 
                    fails to receive promised resources, or has mistakenly purchased the wrong course. All requests undergo a strict verification process.
                </p>
            </section>

            {/* Steps Section */}
            <section className="bg-slate-900 dark:bg-primary/5 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-12 tracking-tighter">How to Request <span className="text-primary italic">Effectively</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-8">
                            {[
                                { step: "01", title: "Verify Your Purchase", text: "Ensure you are within the 48-hour window." },
                                { step: "02", title: "Call Support", text: "Dial +880 184 214 7978 (Available 24/7)." },
                                { step: "03", title: "Provide Data", text: "Clearly state your registered email and phone number." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-6 group">
                                    <span className="text-4xl font-black text-white/10 group-hover:text-primary/40 transition-colors tracking-tighter">{item.step}</span>
                                    <div>
                                        <h4 className="font-black uppercase tracking-widest text-white text-sm mb-2">{item.title}</h4>
                                        <p className="text-slate-400 text-sm leading-relaxed font-medium">{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 flex flex-col justify-center">
                            <AlertCircle className="text-primary mb-4" size={32} />
                            <p className="text-sm font-medium leading-relaxed italic text-slate-300">
                                "Requests are only considered valid if initiated via phone call. Email support serves as a follow-up, but the 48-hour window is tracked via call logs."
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison Grid */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Not Applicable */}
                <div className="p-10 rounded-[3rem] border border-red-100 dark:border-red-900/20 bg-red-50/30 dark:bg-red-950/5">
                    <div className="flex items-center gap-3 mb-8 text-red-600">
                        <XCircle size={24} />
                        <h3 className="text-xl font-black uppercase tracking-tighter">Non-Applicable Cases</h3>
                    </div>
                    <ul className="space-y-4">
                        {[
                            "Requests submitted after the 48-hour window",
                            "Course certificate already earned/completed",
                            "More than 5% of premium content watched",
                            "E-books or digital non-refundable downloads",
                            "Activity detected after request submission",
                            "Subscription cohorts that have already started"
                        ].map((li, i) => (
                            <li key={i} className="flex gap-3 text-sm text-slate-500 font-medium">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-300 mt-2 shrink-0" /> {li}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Applicable */}
                <div className="p-10 rounded-[3rem] border border-emerald-100 dark:border-emerald-900/20 bg-emerald-50/30 dark:bg-emerald-950/5">
                    <div className="flex items-center gap-3 mb-8 text-emerald-600">
                        <CheckCircle2 size={24} />
                        <h3 className="text-xl font-black uppercase tracking-tighter">Approved Cases</h3>
                    </div>
                    <ul className="space-y-4">
                        {[
                            "Mistaken purchase (Switching via voucher)",
                            "Failure to deliver promised resources",
                            "Wrong version (Live vs Recorded) purchase",
                            "Unresolved technical access issues",
                            "Price differences in course transfers"
                        ].map((li, i) => (
                            <li key={i} className="flex gap-3 text-sm text-slate-500 font-medium">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-300 mt-2 shrink-0" /> {li}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Final Disclaimer & Contact */}
            <section className="border-t border-slate-100 dark:border-slate-800 pt-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tighter">
                            The Lockdown <br /><span className="text-primary italic">Process.</span>
                        </h2>
                        <div className="flex gap-4 items-start bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl">
                            <FileLock size={40} className="text-primary shrink-0" />
                            <p className="text-xs text-slate-500 font-medium leading-relaxed">
                                Once submitted, your program is <strong>locked</strong>. Approved refunds result in <strong>total unenrollment</strong>, meaning all progress, certificates, and notes will be permanently removed from your dashboard.
                            </p>
                        </div>
                    </div>
                    
                    <div className="space-y-6">
                        <p className="text-slate-500 font-medium text-sm">Still have questions? Contact our legal & support team directly:</p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href="mailto:support@gradleap.org" className="flex-1 flex items-center justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary transition-all group">
                                <div className="flex items-center gap-3">
                                    <Mail size={18} className="text-primary" />
                                    <span className="text-xs font-black uppercase tracking-widest">Email Us</span>
                                </div>
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a href="tel:+8801842147978" className="flex-1 flex items-center justify-between p-6 rounded-2xl bg-slate-900 text-white hover:bg-primary transition-all group">
                                <div className="flex items-center gap-3">
                                    <PhoneCall size={18} className="text-primary" />
                                    <span className="text-xs font-black uppercase tracking-widest">Call 24/7</span>
                                </div>
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;