import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  Star, Clock, Globe, PlayCircle, CheckCircle2, 
  Award, BarChart, Loader2, Share2, ShieldCheck, 
  User, BookOpen, Zap, Info 
} from 'lucide-react';
import { getCourses } from '../api/courseService';

const CourseDetail: React.FC = () => {
  const { slug } = useParams();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => { 
    window.scrollTo(0, 0);
    getCourses().then(data => {
      const found = data.find((c: any) => c.slug === slug);
      setCourse(found);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <span className="text-slate-500 font-black uppercase tracking-widest text-xs">Loading Syllabus...</span>
      </div>
    </div>
  );

  if (!course) return (
    <div className="min-h-screen flex items-center justify-center dark:bg-slate-950 dark:text-white font-black text-2xl uppercase tracking-tighter">
      Course not found
    </div>
  );

  // Determine course type display based on your data structure
  const isLive = course.is_featured; // Example logic, update based on your API

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      
      {/* --- HERO HEADER --- */}
      <div className="bg-slate-900 relative overflow-hidden py-24 md:py-32">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-0" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #475569 1px, transparent 0)', backgroundSize: '40px 40px' }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="lg:w-2/3">
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-black uppercase text-[10px] tracking-[0.2em]">
                {course.category?.name || "General"}
              </span>
              {course.is_featured && (
                <span className="px-4 py-1.5 rounded-full bg-amber-500 text-white font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-1.5">
                  <Zap size={12} fill="currentColor" /> Featured
                </span>
              )}
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
              {course.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-sm font-bold text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                  <User size={14} className="text-primary" />
                </div>
                <span className="text-slate-200">Instructor: {course.author || "GradLeap Mentor"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={18} className="text-primary"/> English / Bangla
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT COLUMN: INFO */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Overview Card */}
            <section className="relative p-10 bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 mb-8">
                <Info className="text-primary" size={24} />
                <h2 className="text-3xl font-black dark:text-white tracking-tight leading-none uppercase">Course Blueprint</h2>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium mb-6">
                Master the world of <span className="text-slate-900 dark:text-white font-bold">{course.title}</span> through our structured curriculum. 
                Whether you are a beginner or looking to advance your technical stack, this track covers everything from fundamentals to production-grade implementation.
              </p>
              
              {/* Feature Tags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
                {[
                  "Hands-on Project Lab", "Lifetime Content Access", 
                  "Industry Verified Certificate", "Direct Mentor Support"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    <span className="text-xs font-black uppercase tracking-tight text-slate-700 dark:text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Syllabus Preview (Placeholder for high-end look) */}
            <section>
              <h3 className="text-2xl font-black mb-8 dark:text-white tracking-tighter">Curriculum Modules</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((mod) => (
                  <div key={mod} className="p-6 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-between group cursor-pointer hover:border-primary transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
                        <BookOpen size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Module 0{mod}</p>
                        <h4 className="font-bold text-slate-900 dark:text-white">Core Fundamentals & Practical Setup</h4>
                      </div>
                    </div>
                    <PlayCircle size={20} className="text-slate-300 group-hover:text-primary transition-all" />
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: STICKY PURCHASE CARD */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32 space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)]">
                {/* Thumbnail */}
                <div className="relative aspect-video">
                  <img src={course.thumbnail_url} alt={course.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-slate-900/20 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-2xl cursor-pointer hover:scale-110 transition-transform">
                      <PlayCircle size={32} fill="currentColor" />
                    </div>
                  </div>
                </div>

                <div className="p-10">
                  {/* Pricing */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">One-time Investment</span>
                      <div className="flex items-baseline gap-3">
                        <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">৳{course.discounted_price}</span>
                        {course.is_discounted && (
                          <span className="text-xl text-slate-400 line-through font-bold">৳{course.price}</span>
                        )}
                      </div>
                    </div>
                    {course.is_discounted && (
                      <div className="bg-rose-500 text-white px-3 py-1 rounded-lg text-[10px] font-black">-{course.discount_percentage}%</div>
                    )}
                  </div>

                  {/* CTAs */}
                  <div className="space-y-4">
                    <Link 
                      to={`/checkout/recorded/${course.slug}`} 
                      className="group flex items-center justify-center gap-3 w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-[1.5rem] shadow-xl transition-all hover:bg-primary hover:text-white uppercase tracking-widest text-xs"
                    >
                      Enroll in Course <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button className="flex items-center justify-center gap-2 w-full py-4 text-slate-500 font-bold text-xs uppercase tracking-widest hover:text-primary transition-colors">
                      <Share2 size={16} /> Share Syllabus
                    </button>
                  </div>

                  {/* Perks Grid */}
                  <div className="grid grid-cols-2 gap-4 mt-10 pt-10 border-t border-slate-50 dark:border-slate-800">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                        <Clock size={14} className="text-primary" /> Lifetime Access
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                        <BarChart size={14} className="text-primary" /> Intermediate
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                        <ShieldCheck size={14} className="text-primary" /> Certificate
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                        <Globe size={14} className="text-primary" /> Bangla
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Utility Icon for the CTA
const ArrowRight = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
);

export default CourseDetail;