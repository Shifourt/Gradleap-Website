import React from "react";
import { Mail, CheckCircle } from "lucide-react";
import ServiceHero from "../../components/career/ServiceHero";
import ServiceRequestForm from "../../components/career/ServiceRequestForm";

const CoverLetterService: React.FC = () => {
  return (
    <div className="min-h-screen bg-light dark:bg-dark pt-12 pb-24 transition-colors">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <ServiceHero
          title="Professional Cover Letter Writing"
          subtitle="Compelling, personalized cover letters that make recruiters want to meet you."
        />

        {/* Overview */}
        <div className="max-w-3xl mx-auto mb-14 text-center text-muted">
          <p>
            A strong cover letter tells your story beyond your CV. We craft
            tailored cover letters that highlight your strengths, align with
            job descriptions, and leave a lasting impression.
          </p>
        </div>

        {/* Features */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">

          {[
            "Job-specific personalization",
            "Recruiter-friendly structure",
            "Clear value proposition",
            "Industry-aligned tone & keywords",
            "Unlimited revisions",
            "Delivered in editable formats"
          ].map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-default shadow-sm"
            >
              <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
              <span className="text-sm font-medium text-gray-900 dark:text-slate-200">
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* Who is this for */}
        <div className="card max-w-4xl mx-auto mb-20 p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Mail className="w-6 h-6 text-primary" />
            </div>
          </div>

          <h3 className="text-xl font-bold mb-3">
            Who should use this service?
          </h3>

          <p className="text-muted max-w-2xl mx-auto">
            ✔ Job applicants & professionals <br />
            ✔ Career switchers <br />
            ✔ International job seekers <br />
            ✔ Students applying for internships
          </p>
        </div>

        {/* Request Form */}
        <ServiceRequestForm serviceType="cover-letter" />
      </div>
    </div>
  );
};

export default CoverLetterService;
