import React, { useEffect, useState, useMemo } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { 
  Clock, Globe, PlayCircle, CheckCircle2, 
  Loader2, ShieldCheck, 
  User, Info, BarChart,
  ArrowRight, ShoppingCart, Check
} from 'lucide-react';
import { getCourseBySlug } from '../api/courseService';
import { useAuth } from '../context/AuthContext';
import { useCartStore } from '../store/useCartStore'; // Added
import { motion, AnimatePresence } from 'framer-motion';

const CourseDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Zustand Store
  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);
  const setIsOpen = useCartStore((state) => state.setIsOpen);

  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Check if already in cart
  const isItemInCart = useMemo(() => {
    return cart.some((item) => item.slug === slug && (item.product_type === 'recorded' || item.product_type === 'live'));
  }, [cart, slug]);

  // Check enrollment (Using your existing logic)
  const isEnrolled = useMemo(() => {
    if (!user || !course) return false;
    const purchasedKey = `purchased_${user.username}`;
    const purchases = JSON.parse(localStorage.getItem(purchasedKey) || '[]');
    return purchases.some((p: any) => p.id === course.id);
  }, [user, course]);

  const handleAddToCart = () => {
    if (!course) return;
    const type = course.course_type === 'LIVE' ? 'live' : 'recorded';
    
    addToCart({
      id: course.id,
      title: course.title,
      slug: course.slug,
      price: course.price,
      discounted_price: course.discounted_price,
      thumbnail: course.thumbnail_url || course.thumbnail,
      product_type: type as any,
      quantity: 1
    });
    setIsOpen(true);
  };

  const handleBuyNow = () => {
    if (!isItemInCart) handleAddToCart();
    navigate('/checkout');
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
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <span className="text-slate-500 font-black uppercase tracking-widest text-[10px]">Syncing Course Data...</span>
      </div>
    </div>
  );

  if (!course) return (
    <div className="min-h-screen flex flex-col items-center justify-center dark:bg-slate-950 px-6">
      <h2 className="text-white font-black text-2xl uppercase tracking-tighter mb-4">Course not found</h2>
      <Link to="/" className="text-primary font-bold uppercase text-xs tracking-widest">Return Home</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      
      {/* --- HERO HEADER --- */}
      <div className="bg-slate-900 relative overflow-hidden py-20 md:py-28">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-0" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:w-2/3"
          >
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
          </motion.div>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-7 space-y-12">
            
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

                  {isEnrolled ? (
                    <Link to="/dashboard" className="flex items-center justify-center gap-3 w-full py-5 bg-emerald-500 text-white font-black rounded-2xl shadow-lg shadow-emerald-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase tracking-widest text-xs">
                      Continue Learning <ArrowRight size={16} />
                    </Link>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        {/* ADD TO CART */}
                        <button 
                          onClick={handleAddToCart}
                          className={`flex items-center justify-center gap-2 p-5 rounded-2xl transition-all uppercase tracking-widest text-[10px] font-black border-2
                            ${isItemInCart 
                              ? "bg-emerald-500 border-emerald-500 text-white" 
                              : "bg-transparent border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-primary hover:text-primary"
                            }`}
                        >
                          {isItemInCart ? <Check size={18} /> : <ShoppingCart size={18} />}
                        </button>

                        {/* ENROLL NOW / BUY NOW */}
                        <button 
                          onClick={handleBuyNow}
                          className="flex-1 flex items-center justify-center gap-3 py-5 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase tracking-widest text-xs"
                        >
                          Enroll Now <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-8 space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-slate-50 dark:border-slate-800">
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <Clock size={16} className="text-primary" /> Lifetime Access
                      </div>
                      <CheckCircle2 size={16} className="text-emerald-500" />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-slate-50 dark:border-slate-800">
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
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