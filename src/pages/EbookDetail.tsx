import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Star, Globe, ShieldCheck, CheckCircle, Share2, Loader2, BookOpen } from 'lucide-react';
import { ebookService } from "../api/ebookService";

const EbookDetail: React.FC = () => {
  const { slug } = useParams();
  const [ebook, setEbook] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => { 
    window.scrollTo(0, 0);
    const fetchEbook = async () => {
      try {
        setLoading(true);
        // We use the list service because we know it works
        const data = await ebookService.getAllEbooks();
        const target = data.find((item: any) => item.slug === slug);
        setEbook(target);
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEbook();
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950">
      <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
      <p className="text-slate-500 font-bold animate-pulse">Fetching book details...</p>
    </div>
  );

  // If ebook is null or undefined after loading
  if (!ebook) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950">
      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4">E-book not found</h2>
      <Link to="/ebooks" className="btn-primary px-6 py-2">Back to Library</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT: Cover & Specs */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-8">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                {/* FIXED: Changed ebook.image to ebook.thumbnail_url */}
                <img 
                  src={ebook.thumbnail_url} 
                  alt={ebook.title} 
                  className="w-full h-full object-cover" 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] uppercase font-black text-slate-400 block mb-1">Format</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white uppercase">{ebook.format || 'Digital'}</span>
                 </div>
                 <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] uppercase font-black text-slate-400 block mb-1">Pages</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{ebook.pages || 'Variable'}</span>
                 </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Content */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest mb-4">
                {/* FIXED: Changed ebook.category to ebook.category.name */}
                <span>{ebook.category?.name}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="text-slate-500 font-bold">Ref: {ebook.id}</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-black text-slate-900 dark:text-white mb-4 leading-[1.1] tracking-tighter">
              {ebook.title}
            </h1>
            
            <p className="text-xl text-slate-500 dark:text-slate-400 mb-8 italic">
              Written by <span className="text-slate-900 dark:text-white font-bold not-italic underline decoration-primary/30 underline-offset-4">{ebook.author}</span>
            </p>

            {/* Price & Action Card */}
            <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border border-slate-100 dark:border-slate-800 shadow-sm">
                <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-1">Lifetime Access</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-black text-slate-900 dark:text-white">
                        ${ebook.discounted_price}
                      </span>
                      {ebook.is_discounted && (
                        <span className="text-xl text-slate-400 line-through font-bold">${ebook.price}</span>
                      )}
                    </div>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <Link
                        to={`/checkout/ebook/${ebook.slug}`}
                        className="flex-grow md:flex-none px-12 py-5 bg-primary text-white font-black rounded-2xl hover:scale-105 transition shadow-xl shadow-primary/20 text-center uppercase text-sm tracking-widest"
                    >
                        Buy Now
                    </Link>
                    <button className="p-5 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 transition shadow-sm">
                        <Share2 className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Content Sections */}
            <div className="space-y-12">
                <section>
                    <div className="flex items-center gap-3 mb-6">
                      <BookOpen className="text-primary w-6 h-6" />
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Overview</h2>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-medium">
                        {ebook.description || `Master ${ebook.title} with this comprehensive guide by ${ebook.author}. This technical e-book covers the core fundamentals and advanced strategies to help you excel in your field.`} 
                    </p>
                </section>

                {/* What's Inside (Highlights) */}
                {ebook.highlights && ebook.highlights.length > 0 && (
                  <section>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">What's Inside</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {ebook.highlights.map((item: string, index: number) => (
                              <div key={index} className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                  <span className="text-slate-700 dark:text-slate-300 font-bold text-sm">{item}</span>
                              </div>
                          ))}
                      </div>
                  </section>
                )}

                {/* Trust Badges */}
                <div className="pt-10 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-8">
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-500" />
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Verified Purchase</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-blue-500" />
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Global English</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Top Rated Title</span>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EbookDetail;