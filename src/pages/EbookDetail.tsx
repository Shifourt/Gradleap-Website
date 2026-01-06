import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Star, BookOpen, FileText, Globe, Calendar, ShieldCheck, CheckCircle, Share2 } from 'lucide-react';
import { MOCK_EBOOKS } from '../utils/constants';

const EbookDetail: React.FC = () => {
  const { slug } = useParams();
  
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  const ebook = MOCK_EBOOKS.find(e => e.slug === slug);

  if (!ebook) {
    return <div className="py-20 text-center">E-book not found</div>;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* LEFT: Cover & Specs (Sticky) */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-8">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
                <img src={ebook.image} alt={ebook.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Format</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{ebook.format}</span>
                 </div>
                 <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Pages</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{ebook.pages}</span>
                 </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Content */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-primary font-bold text-sm mb-4">
                <span>{ebook.category}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="text-slate-500 font-medium">Published {ebook.published}</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight">
              {ebook.title}
            </h1>
            
            <p className="text-xl text-slate-500 dark:text-slate-400 mb-8 italic">
              Written by <span className="text-slate-900 dark:text-white font-semibold not-italic">{ebook.author}</span>
            </p>

            <div className="flex flex-wrap gap-6 mb-10 pb-10 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-current" />
                <span className="font-bold text-slate-900 dark:text-white">{ebook.rating}</span>
                <span className="text-slate-400 text-sm">(84 reviews)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm font-medium">
                <Globe className="w-4 h-4" /> {ebook.language}
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-500" /> Secure Download
              </div>
            </div>

            {/* Price & Buy Card (Mobile style integrated) */}
            <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border border-slate-100 dark:border-slate-800">
                <div>
                    <span className="text-sm text-slate-500 block">Single Purchase</span>
                    <span className="text-4xl font-black text-slate-900 dark:text-white">${ebook.price}</span>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <Link
                        to={`/checkout/ebook/${ebook.slug}`}
                        className="flex-grow md:flex-none px-10 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition shadow-lg shadow-primary/20 text-center"
                    >
                        Buy Now
                    </Link>
                    <button className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 transition">
                        <Share2 className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Tabs / Content Sections */}
            <div className="space-y-10">
                <section>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Description</h2>
                    <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
                        {ebook.description} 
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">What's Inside</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {ebook.highlights.map((item: string) => (
                            <div key={item} className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                <span className="text-slate-700 dark:text-slate-300 font-medium">{item}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Footer Specs */}
                <div className="pt-10 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase block mb-1">ISBN</span>
                        <span className="text-sm text-slate-900 dark:text-white">{ebook.isbn}</span>
                    </div>
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Last Updated</span>
                        <span className="text-sm text-slate-900 dark:text-white">{ebook.lastUpdated}</span>
                    </div>
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Publisher</span>
                        <span className="text-sm text-slate-900 dark:text-white">GradLeap Press</span>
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