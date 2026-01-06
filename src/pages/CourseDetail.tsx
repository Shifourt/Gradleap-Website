import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  Star, Clock, Globe, PlayCircle, CheckCircle2, 
  Award, BarChart, BookOpen, Share2, AlertCircle, FileText
} from 'lucide-react';
import { MOCK_COURSES } from '../utils/constants';

const CourseDetail: React.FC = () => {
  const { slug } = useParams();
  
  // Scroll to top on load
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  const course = MOCK_COURSES.find(c => c.slug === slug);

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Course not found</h2>
        <Link to="/courses" className="mt-4 text-primary hover:underline">Return to catalog</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      
      {/* 1. HERO HEADER (Cinematic Dark Mode) */}
      <div className="bg-slate-900 relative text-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-sm font-semibold text-purple-400 mb-4 uppercase tracking-wider">
                        <Link to="/courses" className="hover:text-purple-300">Courses</Link> 
                        <span>/</span>
                        <span>{course.category}</span>
                    </div>

                    <h1 className="text-3xl text-slate-300 md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
                        {course.title}
                    </h1>
                    
                    <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl">
                        {course.description}
                    </p>

                    {/* Stats */}
                    <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
                        <div className="flex items-center gap-1.5 text-amber-400">
                            <Star className="w-5 h-5 fill-current" />
                            <span className="font-bold text-white">{course.rating}</span>
                            <span className="underline decoration-slate-600 underline-offset-4">(125 ratings)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Globe className="w-4 h-4" />
                            <span>{course.language}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <AlertCircle className="w-4 h-4" />
                            <span>Last updated {course.lastUpdated}</span>
                        </div>
                    </div>
                </div>
            </div>
         </div>
      </div>

      {/* 2. MAIN LAYOUT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* LEFT COLUMN: Content */}
            <div className="lg:col-span-2 space-y-12">
                
                {/* Learning Outcomes */}
                <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 bg-white dark:bg-slate-900">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">What you'll learn</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {course.whatYouWillLearn?.map((item, i) => (
                            <div key={i} className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-600 dark:text-slate-300 text-sm">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Curriculum */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Course Content</h2>
                    <div className="space-y-3">
                        {course.curriculum.map((section, idx) => (
                            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                                <div className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 font-bold text-sm">
                                            {idx + 1}
                                        </div>
                                        <h3 className="font-semibold text-slate-900 dark:text-slate-200">{section.title}</h3>
                                    </div>
                                    <div className="text-xs text-slate-500 flex items-center gap-2">
                                        <PlayCircle className="w-4 h-4" />
                                        {section.lessons} lessons
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Instructor */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Instructor</h2>
                    <div className="bg-slate-100 dark:bg-slate-900/50 rounded-2xl p-6 flex flex-col sm:flex-row gap-6">
                        <div className="w-16 h-16 rounded-full bg-slate-300 flex-shrink-0 overflow-hidden">
                             <img src={`https://ui-avatars.com/api/?name=${course.instructor}&background=random`} alt={course.instructor} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{course.instructor}</h3>
                            <p className="text-purple-600 dark:text-purple-400 text-sm font-medium mb-2">Senior Developer & Educator</p>
                            <p className="text-slate-600 dark:text-slate-400 text-sm">
                                Passionate about teaching complex topics in simple, understandable ways.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT COLUMN: Sticky Sidebar */}
            <div className="lg:col-span-1 relative">
                <div className="sticky top-24 lg:-mt-48 z-20"> {/* Negative margin to overlap header slightly */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
                        
                        {/* Video Preview */}
                        <div className="relative h-48 group cursor-pointer bg-slate-900">
                            <img src={course.image} alt="Preview" className="w-full h-full object-cover opacity-90" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                    <PlayCircle className="w-6 h-6 text-primary fill-current ml-1" />
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-center">
                                <span className="text-white text-xs font-semibold">Preview Course</span>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex items-end gap-3 mb-6">
                                <span className="text-3xl font-bold text-slate-900 dark:text-white">${course.price}</span>
                                <span className="text-lg text-slate-400 line-through decoration-slate-400">$99.99</span>
                            </div>

                            <Link
                                to={`/checkout/course/${course.slug}`}
                                className="block w-full py-3.5 bg-primary text-white text-center font-bold rounded-xl hover:bg-primary/90 transition shadow-lg shadow-primary/25 mb-4"
                            >
                                Enroll Now
                            </Link>

                            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                                <h4 className="font-bold text-slate-900 dark:text-white">This course includes:</h4>
                                <div className="flex items-center gap-3">
                                    <PlayCircle className="w-4 h-4 text-slate-400" />
                                    <span>{course.duration} on-demand video</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <FileText className="w-4 h-4 text-slate-400" />
                                    <span>5 downloadable resources</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Award className="w-4 h-4 text-slate-400" />
                                    <span>Certificate of completion</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Globe className="w-4 h-4 text-slate-400" />
                                    <span>Full Lifetime Access</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-sm font-semibold text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition">
                            <span>Share</span>
                            <Share2 className="w-4 h-4" />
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