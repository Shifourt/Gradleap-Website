import React, { useEffect, useState, useMemo } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { 
  Clock, Globe, PlayCircle, CheckCircle2, 
  Loader2, ShieldCheck, 
  User, BookOpen, Zap, Info, BarChart,
  ArrowRight, GraduationCap, Award, Briefcase
} from 'lucide-react';
import { getCourseBySlug } from '../api/courseService';
import { useAuth } from '../context/AuthContext';

const CourseDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const isEnrolled = useMemo(() => {
    if (!user || !course) return false;
    const purchasedKey = `purchased_${user.username}`;
    const purchases = JSON.parse(localStorage.getItem(purchasedKey) || '[]');
    return purchases.some((p: any) => p.id === course.id);
  }, [user, course]);

  const getCheckoutUrl = () => {
    if (!course) return '#';
    const type = course.course_type === 'LIVE' ? 'live' : 'recorded';
    return `/checkout/${type}/${course.slug}`;
  };
  
  useEffect(() => { 
    window.scrollTo(0, 0);
    if (slug) {
      setLoading(true);
      getCourseBySlug(slug)
        .then(data => {
          setCourse(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <span className="text-slate-500 font-black uppercase tracking-widest text-xs">Loading Course...</span>
      </div>
    </div>
  );

  if (!course) return (
    <div className="min-h-screen flex items-center justify-center dark:bg-slate-950 dark:text-white font-black text-2xl uppercase tracking-tighter">
      Course not found
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      
      {/* --- HERO HEADER --- */}
      <div className="bg-slate-900 relative overflow-hidden py-20 md:py-28">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-0" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="lg:w-2/3">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-black uppercase text-[10px] tracking-[0.2em]">
                {course.category?.name}
              </span>
              {course.course_type === 'LIVE' && (
                <span className="px-4 py-1.5 rounded-full bg-rose-600 text-white font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-1.5 animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full" /> Live Class
                </span>
              )}
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-[1.1]">
              {course.title}
            </h1>
            
            <p className="text-slate-400 text-lg font-medium mb-8 line-clamp-2 max-w-2xl whitespace-pre-line">
              {course.short_description}
            </p>
            
            <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-sm font-bold text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                  <User size={14} className="text-primary" />
                </div>
                <span className="text-slate-200">Mentor: {course.instructor_name || "Shahriar Jahan Rafi"}</span>
              </div>
              <div className="flex items-center gap-2 uppercase tracking-widest text-[11px]">
                <Globe size={16} className="text-primary"/> {course.language}
              </div>
              <div className="flex items-center gap-2 uppercase tracking-widest text-[11px]">
                <BarChart size={16} className="text-primary"/> {course.level}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- HIGHLIGHTS STRIP --- */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Briefcase size={20}/>, label: "100% Internship", sub: "Job Assistance" },
            { icon: <GraduationCap size={20}/>, label: "Higher Ed", sub: "Scholarship Support" },
            { icon: <Zap size={20}/>, label: "30+ Projects", sub: "Hands-on Learning" },
            { icon: <Award size={20}/>, label: "Research", sub: "Publication Guide" },
          ].map((item, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl flex flex-col items-center text-center">
              <div className="text-primary mb-3 bg-primary/10 p-3 rounded-2xl">{item.icon}</div>
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{item.sub}</p>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">{item.label}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-7 space-y-12">
            
            {/* Description */}
            <section className="prose prose-slate dark:prose-invert max-w-none">
              <div className="flex items-center gap-3 mb-6">
                <Info className="text-primary" size={24} />
                <h2 className="text-3xl font-black dark:text-white tracking-tight leading-none uppercase m-0">Description</h2>
              </div>
              <div 
                className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium"
                dangerouslySetInnerHTML={{ __html: course.description }} 
              />
            </section>

            {/* CONDITIONAL CURRICULUM: Hidden for LIVE courses */}
            {course.course_type !== 'LIVE' && (
              <section>
                <h3 className="text-2xl font-black mb-8 dark:text-white tracking-tighter uppercase">Syllabus & Curriculum</h3>
                <div className="space-y-4">
                  {course.modules?.map((module: any, idx: number) => (
                    <div key={module.id} className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <span className="font-black text-sm">{idx + 1}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-lg text-slate-900 dark:text-white leading-tight">{module.title}</h4>
                          <p className="text-sm text-slate-500 mt-1">{module.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* MENTOR PROFILE */}
            <section className="p-8 bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-32 h-32 rounded-3xl bg-primary/20 flex-shrink-0 overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl">
                   <img src="https://ui-avatars.com/api/?name=Shahriar+Rafi&background=0D8ABC&color=fff" alt="Mentor" className="w-full h-full object-cover"/>
                </div>
                <div>
                  <h3 className="text-2xl font-black dark:text-white uppercase tracking-tighter">Meet Your Lead Mentor</h3>
                  <h4 className="text-xl font-bold text-primary mt-1">Shahriar Jahan Rafi</h4>
                  <p className="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed text-sm">
                    BSc in CSE | MS in Applied Statistics (JU) | MS in CS (China) | ACMP (IBA, DU). 
                    7+ years of industry experience, having trained 5,000+ students in AI and Data Science.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32">
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
                
                <div className="relative aspect-video group cursor-pointer" onClick={() => window.open(course.video_preview_url, '_blank')}>
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-xl">
                      <PlayCircle size={32} fill="currentColor" />
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex flex-col mb-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">Total Course Fee</span>
                    <div className="flex items-center gap-4">
                      <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                        ৳{Number(course.discounted_price).toLocaleString()}
                      </span>
                      {course.is_discounted && (
                        <div className="flex flex-col">
                          <span className="text-lg text-slate-400 line-through font-bold leading-none">৳{Number(course.price).toLocaleString()}</span>
                          <span className="text-emerald-500 text-[11px] font-black uppercase mt-1">Save {course.discount_percentage}%</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* INSTALLMENT BOX */}
                  {course.course_type === 'LIVE' && (
                    <div className="mb-8 p-5 bg-primary/5 rounded-3xl border border-primary/10">
                      <p className="text-[10px] font-black uppercase text-primary mb-3 tracking-widest">Installment Plan</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-400">
                          <span>1st Installment (Admission)</span>
                          <span className="text-slate-900 dark:text-white">৳25,000</span>
                        </div>
                        <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-400">
                          <span>2nd Installment (2nd Month)</span>
                          <span className="text-slate-900 dark:text-white">৳15,000</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {isEnrolled ? (
                    <Link to="/dashboard" className="flex items-center justify-center gap-3 w-full py-5 bg-emerald-500 text-white font-black rounded-2xl shadow-lg shadow-emerald-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase tracking-widest text-xs">
                      Continue Learning <ArrowRight size={16} />
                    </Link>
                  ) : (
                    <Link to={getCheckoutUrl()} className="flex items-center justify-center gap-3 w-full py-5 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase tracking-widest text-xs">
                      Enroll Now
                    </Link>
                  )}

                  <div className="mt-8 space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-slate-50 dark:border-slate-800">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-tight">
                        <Clock size={16} className="text-primary" /> Lifetime Access
                      </div>
                      <CheckCircle2 size={16} className="text-emerald-500" />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-slate-50 dark:border-slate-800">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-tight">
                        <ShieldCheck size={16} className="text-primary" /> Certification
                      </div>
                      <CheckCircle2 size={16} className="text-emerald-500" />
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

export default CourseDetail;