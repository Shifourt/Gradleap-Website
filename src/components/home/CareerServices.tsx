import React from 'react';
import { motion } from 'framer-motion';
import { ROUTES } from '../../routes/routes'; 
import { 
  FileText, Video, Globe2, ArrowRight, 
  FileSearch, UserCheck, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CareerServices = () => {
  const services = [
    {
      title: "Study Abroad Guidance",
      description: "Complete support for university selection, application, and visa processing for top global destinations.",
      icon: <Globe2 className="w-8 h-8" />,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      tags: ["Visa Help", "University Shortlisting"],
      link: ROUTES.STUDY_ABROAD
    },
    {
      title: "Winning CV & SOP Design",
      description: "ATS-friendly resumes and high-impact Statement of Purpose (SOP) writing to help you stand out.",
      icon: <FileText className="w-8 h-8" />,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      tags: ["ATS-Ready", "Storytelling"],
      link: ROUTES.CV_SERVICE
    },
    {
      title: "Portfolio & Code Review",
      description: "Get your GitHub and portfolio audited by industry experts to ensure you are job-ready.",
      icon: <FileSearch className="w-8 h-8" />,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      tags: ["GitHub Audit", "Project Feedback"],
      link: ROUTES.PORTFOLIO_SERVICE
    },
    {
      title: "Professional Video Resume",
      description: "Go beyond paper. We help you script and record professional video intros that impress HRs.",
      icon: <Video className="w-8 h-8" />,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
      tags: ["Scripting", "Presentation"],
      link: ROUTES.VIDEO_RESUME_SERVICE
    }
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={16} className="text-blue-600" />
              <h2 className="text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest">
                Career Support Services
              </h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
              We don't just teach. <br/> 
              <span className="text-blue-600">We get you hired.</span>
            </h3>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-sm">
            Everything you need to move from "Student" to "Professional" in one place.
          </p>
        </div>

        {/* Simplified Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              // Simple single fade-in animation
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex flex-col sm:flex-row gap-6">
                <div className={`shrink-0 w-16 h-16 rounded-2xl ${service.bg} ${service.color} flex items-center justify-center`}>
                  {service.icon}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {service.title}
                  </h4>
                  
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
                    {service.description}
                  </p>
                  
                  <Link 
                    to={service.link} 
                    className={`inline-flex items-center gap-2 text-sm font-bold ${service.color} hover:underline`}
                  >
                    Explore Service <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-slate-900 rounded-[2rem] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full border-2 border-blue-500 flex items-center justify-center text-2xl font-black">
              92%
            </div>
            <div>
              <h4 className="text-xl font-bold">Placement Success Rate</h4>
              <p className="text-slate-400 text-sm">GradLeap students secure roles within 6 months.</p>
            </div>
          </div>
          
          <Link 
            to={ROUTES.CONSULTANCY}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-colors flex items-center gap-3"
          >
             Book a Career Session <UserCheck size={20} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default CareerServices;