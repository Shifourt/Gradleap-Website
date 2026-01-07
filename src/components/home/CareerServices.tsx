import React from 'react';
import { motion } from 'framer-motion';
import { ROUTES } from '../../routes/routes';
import { 
  Plane, FileText, Video, Briefcase, 
  Globe2, GraduationCap, ArrowRight, CheckCircle2,
  FileSearch, UserCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CareerServices = () => {
  const services = [
    {
      title: "Study Abroad Guidance",
      description: "Complete support for university selection, application, and visa processing for top global destinations.",
      icon: <Globe2 className="w-8 h-8" />,
      color: "bg-blue-500",
      tags: ["Visa Help", "University Shortlisting"],
      link: ROUTES.STUDY_ABROAD
    },
    {
      title: "Winning CV & SOP Design",
      description: "ATS-friendly resumes and high-impact Statement of Purpose (SOP) writing to help you stand out.",
      icon: <FileText className="w-8 h-8" />,
      color: "bg-purple-500",
      tags: ["ATS-Ready", "Storytelling"],
      link: ROUTES.CV_SERVICE
    },
    {
      title: "Portfolio & Code Review",
      description: "Get your GitHub and portfolio audited by industry experts to ensure you are job-ready.",
      icon: <FileSearch className="w-8 h-8" />,
      color: "bg-emerald-500",
      tags: ["GitHub Audit", "Project Feedback"],
      link: ROUTES.PORTFOLIO_SERVICE
    },
    {
      title: "Professional Video Resume",
      description: "Go beyond paper. We help you script and record professional video intros that impress HRs.",
      icon: <Video className="w-8 h-8" />,
      color: "bg-rose-500",
      tags: ["Scripting", "Presentation"],
      link: ROUTES.VIDEO_RESUME_SERVICE
    }
  ];

  return (
    <section className="py-24 bg-light dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section - Clear and Simple */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-primary font-bold text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
              <CheckCircle2 size={18} /> Career Support Services
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-dark dark:text-white leading-tight">
              We don't just teach. <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-primary to-purple-500">We get you hired.</span>
            </h3>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-sm">
            Everything you need to move from "Student" to "Professional" in one place.
          </p>
        </div>

        {/* Services List - Simple Vertical/Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col sm:flex-row gap-6"
            >
              {/* Icon Container */}
              <div className={`shrink-0 w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center text-white shadow-lg`}>
                {service.icon}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  {service.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500">
                      {tag}
                    </span>
                  ))}
                </div>
                <h4 className="text-2xl font-bold text-dark dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <Link 
                  to={service.link} 
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all"
                >
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- Featured Stat / CTA --- */}
        <div className="mt-16 bg-dark dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full border-4 border-primary/30 flex items-center justify-center text-xl font-black">
                92%
              </div>
              <div>
                <h4 className="text-xl text-slate-100 font-bold">Placement Success Rate</h4>
                <p className="text-slate-400 text-sm">Students who used our career services secured jobs within 6 months.</p>
              </div>
            </div>
            
            <Link 
            to={ROUTES.CONSULTANCY}
            className="bg-primary hover:bg-secondary text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-primary/20 flex items-center gap-3 whitespace-nowrap"
            >
               Book a Career Session <UserCheck size={20} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CareerServices;