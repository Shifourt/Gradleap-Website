import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  Star, Clock, Globe, PlayCircle, CheckCircle2, 
  Award, BarChart, BookOpen, Share2, AlertCircle, 
  FileText, Calendar, Video, ShieldCheck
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
        <Link to="/courses" className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg">Return to catalog</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors">
      
      {/* 1. CINEMATIC HERO HEADER */}
      <div className="bg-slate-900 relative text-white overflow-hidden">
         {/* Background Decoration */}
         <div className="absolute inset-0 z-0">
            <img src={course.image} alt="" className="w-full h-full object-cover opacity-10 blur-2xl scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
         </div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                    {/* Breadcrumbs & Badge */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex items-center gap-2 text-sm font-semibold text-purple-400 uppercase tracking-wider">
                            <Link to="/courses" className="hover:text-purple-300 transition">Courses</Link> 
                            <span>/</span>
                            <span>{course.category}</span>
                        </div>
                        <span className={`px-3 py-0.5 rounded-full text-[10px] font-bold uppercase ${course.isLive ? 'bg-red-500 text-white' : 'bg-purple-600 text-white'}`}>
                            {course.isLive ? 'Live Session' : 'Self-Paced'}
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight text-slate-100">
                        {course.title}
                    </h1>
                    
                    <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl">
                        {course.description}
                    </p>

                    {/* Meta Stats */}
                    <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
                        <div className="flex items-center gap-1.5 text-amber-400">
                            <Star className="w-5 h-5 fill-current" />
                            <span className="font-bold text-white">{course.rating}</span>
                            <span className="text-slate-400">(450+ students)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Globe className="w-4 h-4 text-slate-500" />
                            <span>{course.language}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <AlertCircle className="w-4 h-4 text-slate-500" />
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
                <section className="border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 bg-white dark:bg-slate-900 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">What you'll learn</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {course.whatYouWillLearn?.map((item, i) => (
                            <div key={i} className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Live Specific Notice (Conditional) */}
                {course.isLive && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-6 rounded-2xl flex items-start gap-4">
                        <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
                        <div>
                            <h3 className="font-bold text-blue-900 dark:text-blue-200">Interactive Live Schedule</h3>
                            <p className="text-sm text-blue-700 dark:text-blue-300">
                                This is a live instructor-led course. Sessions are scheduled starting <strong>{course.startTime ? new Date(course.startTime).toLocaleDateString() : 'soon'}</strong>. Recordings will be available after each class.
                            </p>
                        </div>
                    </div>
                )}

                {/* Curriculum */}
                <section>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Course Content</h2>
                    <div className="space-y-3">
                        {course.curriculum.map((section, idx) => (
                            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:border-purple-400/50 transition-colors">
                                <div className="p-4 flex items-center justify-between cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 font-bold text-sm">
                                            {idx + 1}
                                        </div>
                                        <h3 className="font-semibold text-slate-900 dark:text-slate-200">{section.title}</h3>
                                    </div>
                                    <div className="text-xs text-slate-500 flex items-center gap-2 font-medium">
                                        {course.isLive ? <Video className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                                        {section.lessons} modules
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Instructor */}
                <section>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Instructor</h2>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row gap-6">
                        <div className="w-20 h-20 rounded-full flex-shrink-0 overflow-hidden ring-4 ring-slate-100 dark:ring-slate-800">
                             <img src={`https://ui-avatars.com/api/?name=${course.instructor}&background=6366f1&color=fff`} alt={course.instructor} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{course.instructor}</h3>
                            <p className="text-purple-600 dark:text-purple-400 text-sm font-semibold mb-3 tracking-wide uppercase">Senior Educator & Mentor</p>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Expert in {course.category}. Dedicated to bridging the gap between theory and industry-ready skills through hands-on practice.
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            {/* RIGHT COLUMN: Sticky Sidebar */}
            <div className="lg:col-span-1 relative">
                <div className="sticky top-24 lg:-mt-48 z-20">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
                        
                        {/* Media Preview */}
                        <div className="relative h-52 group cursor-pointer bg-slate-900">
                            <img src={course.image} alt="Preview" className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                                    <PlayCircle className="w-8 h-8 text-purple-600 fill-current ml-1" />
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent text-center">
                                <span className="text-white text-xs font-bold tracking-widest uppercase">Preview This Course</span>
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">${course.price}</span>
                                <span className="text-xl text-slate-400 line-through decoration-slate-400/50">$99.99</span>
                            </div>

                            <Link
                                to={`/checkout/${course.isLive ? 'live' : 'recorded'}/${course.slug}`}
                                className="block w-full py-4 bg-purple-600 text-white text-center font-bold rounded-xl hover:bg-purple-700 transition shadow-xl shadow-purple-500/20 mb-6 text-lg"
                            >
                                {course.enrolled ? 'Go to Classroom' : 'Enroll Now'}
                            </Link>

                            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400 pt-6 border-t border-slate-100 dark:border-slate-800">
                                <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">This course includes:</h4>
                                <div className="flex items-center gap-3">
                                    <Clock className="w-4 h-4 text-purple-500" />
                                    <span>{course.duration} {course.isLive ? 'Live Training' : 'On-demand Video'}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <BarChart className="w-4 h-4 text-purple-500" />
                                    <span>{course.level} Complexity</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Award className="w-4 h-4 text-purple-500" />
                                    <span>Certificate of Completion</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <ShieldCheck className="w-4 h-4 text-purple-500" />
                                    <span>Full Lifetime Access</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition">
                            <span>Share Course</span>
                            <Share2 className="w-4 h-4" />
                        </div>
                    </div>
                    
                    {/* Secondary CTA */}
                    <div className="mt-6 p-4 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                        <p className="text-xs font-bold text-slate-500 mb-2 uppercase">Training a team?</p>
                        <button className="text-sm font-bold text-purple-600 hover:underline">View Enterprise Pricing</button>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default CourseDetail;