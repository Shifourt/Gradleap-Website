import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  Calendar, Clock, PlayCircle, CheckCircle2, 
  BarChart, Globe, Award, BookOpen, Share2, 
  Star, ShieldCheck
} from "lucide-react";
import { MOCK_LIVE_CLASSES } from "../utils/constants"; // Adjust path as needed

const LiveCourseDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Find class logic (adjust matching logic based on your slug structure)
  const liveClass = MOCK_LIVE_CLASSES.find(
    c => c.slug === slug || c.title.toLowerCase().replace(/\s+/g, "-") === slug
  );

  if (!liveClass) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center bg-slate-50 dark:bg-slate-950">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-4">Class Not Found</h2>
        <Link to="/courses/live" className="px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-all">
          Browse Live Classes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors">
      
      {/* 1. HERO SECTION (Dark Mode default for cinematic feel) */}
      <div className="bg-slate-900 text-white relative overflow-hidden">
        {/* Background Blur Effect */}
        <div className="absolute inset-0 z-0">
          <img src={liveClass.image} alt="" className="w-full h-full object-cover opacity-20 blur-xl scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
          <div className="max-w-3xl">
            
            {/* Breadcrumb / Category */}
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-400 mb-4 uppercase tracking-wider">
              <Link to="/courses/live" className="hover:text-blue-300">Live Courses</Link> 
              <span>/</span>
              <span>{liveClass.category}</span>
            </div>

            <h1 className="text-3xl text-slate-300 md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
              {liveClass.title}
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
              {liveClass.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300 mb-8">
              <div className="flex items-center gap-1.5 text-amber-400">
                <Star className="w-5 h-5 fill-current" />
                <span className="font-bold text-white">{liveClass.rating}</span>
                <span className="underline decoration-slate-600 underline-offset-4 cursor-pointer hover:text-white transition">
                  (45 Reviews)
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center border border-slate-600">
                   <span className="text-xs font-bold">JD</span>
                </div>
                <span>Created by <span className="text-white font-semibold hover:underline cursor-pointer">{liveClass.instructor}</span></span>
              </div>
              
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                <span>{liveClass.language}</span>
              </div>
              
              <div className="flex items-center gap-1.5">
                 <Calendar className="w-4 h-4" />
                 <span>Last updated: {liveClass.lastUpdated}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT LAYOUT (Grid) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* LEFT COLUMN (Content) */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* What you'll learn */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 bg-white dark:bg-slate-900/50">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">What you'll learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {liveClass.whatYouWillLearn?.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum / Syllabus */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Course Content</h2>
              <div className="space-y-4">
                {liveClass.curriculum?.map((section, idx) => (
                  <div key={idx} className="group border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 overflow-hidden hover:border-primary/50 transition-colors">
                    <div className="p-4 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold text-sm">
                          {idx + 1}
                        </span>
                        <h3 className="font-semibold text-slate-900 dark:text-slate-200">{section.title}</h3>
                      </div>
                      <span className="text-xs text-slate-500 font-medium bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {section.lessons} lessons
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements / Description */}
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Description</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {liveClass.description} This course is designed to take you from the basics to advanced concepts through real-world projects. You will work with industry-standard tools and workflows.
              </p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-6 mb-3">Who this course is for:</h3>
              <ul className="list-disc pl-5 text-slate-600 dark:text-slate-300 space-y-2">
                <li>Beginner developers looking to upskill.</li>
                <li>Students wanting hands-on practical experience.</li>
                <li>Professionals aiming for a career transition.</li>
              </ul>
            </div>

            {/* Instructor Bio */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Your Instructor</h2>
              <div className="flex flex-col sm:flex-row gap-6 items-start p-6 bg-slate-100 dark:bg-slate-900 rounded-2xl">
                <div className="w-20 h-20 rounded-full bg-slate-300 flex-shrink-0 overflow-hidden">
                    <img src={`https://ui-avatars.com/api/?name=${liveClass.instructor}&background=random`} alt={liveClass.instructor} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{liveClass.instructor}</h3>
                  <p className="text-primary font-medium text-sm mb-3">Senior Software Engineer @ TechCorp</p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    With over 10 years of experience in the industry, I have helped thousands of students break into tech. My teaching style focuses on "learning by doing."
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN (Sticky Sidebar) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              
              {/* CARD */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
                
                {/* Video Preview */}
                <div className="relative h-48 group cursor-pointer">
                  <img src={liveClass.image} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-all">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <PlayCircle className="w-6 h-6 text-slate-900 fill-current ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-0 right-0 text-center">
                    <span className="text-white font-semibold text-sm drop-shadow-md">Preview this course</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                       <span className="text-3xl font-bold text-slate-900 dark:text-white">${liveClass.price}</span>
                       <span className="text-lg text-slate-400 line-through">${(liveClass.price * 1.5).toFixed(2)}</span>
                       <span className="text-xs font-bold text-amber-500 border border-amber-500/20 bg-amber-500/10 px-2 py-1 rounded">25% OFF</span>
                    </div>
                    <p className="text-red-500 text-sm flex items-center gap-1 font-medium">
                        <Clock className="w-4 h-4" /> Offer ends in 5 hours!
                    </p>
                  </div>

                  <Link
                    to={`/checkout/live/${liveClass.slug}`}
                    className="block w-full py-4 bg-primary text-white text-center font-bold text-lg rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 mb-3"
                  >
                    Enroll Now
                  </Link>
                  
                  <p className="text-center text-xs text-slate-500 mb-6">30-Day Money-Back Guarantee</p>

                  <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
                    <h4 className="font-bold text-slate-900 dark:text-white">This course includes:</h4>
                    <div className="flex items-center gap-3">
                        <PlayCircle className="w-4 h-4 text-slate-400" />
                        <span>{liveClass.duration} on-demand video</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <BookOpen className="w-4 h-4 text-slate-400" />
                        <span>35 Articles & Resources</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <BarChart className="w-4 h-4 text-slate-400" />
                        <span>{liveClass.level} Level</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Award className="w-4 h-4 text-slate-400" />
                        <span>Certificate of completion</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition">
                  <span>Share</span>
                  <Share2 className="w-4 h-4" />
                </div>
              </div>

              {/* Corporate Training CTA */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 bg-white dark:bg-slate-900">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Training 5 or more people?</h3>
                <p className="text-sm text-slate-500 mb-3">Get your team access to over 2,000+ top Udemy courses anytime, anywhere.</p>
                <button className="text-sm font-bold text-slate-900 dark:text-white hover:underline">
                  Get GradLeap Business
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveCourseDetail;