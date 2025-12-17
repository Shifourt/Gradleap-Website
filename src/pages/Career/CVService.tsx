import React from "react";
import { FileText, CheckCircle } from "lucide-react";
import ServiceHero from "../../components/career/ServiceHero";
import ServiceRequestForm from "../../components/career/ServiceRequestForm";

const CVService: React.FC = () => {
  return (
    <div className="min-h-screen bg-light dark:bg-dark pt-12 pb-24 transition-colors">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <ServiceHero
          title="Professional CV Writing Service"
          subtitle="Get a recruiter-ready, ATS-optimized CV tailored to your career goals."
        />

        {/* Overview */}
        <div className="max-w-3xl mx-auto mb-14 text-center text-muted">
          <p>
            Our expert-crafted CVs are designed to pass Applicant Tracking
            Systems (ATS) and impress hiring managers. Whether you're a
            student, professional, or career switcher — we’ve got you covered.
          </p>
        </div>

        {/* Features */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">

          {[
            "ATS-optimized formatting",
            "Industry-specific keywords",
            "Professional layout & structure",
            "Role-based customization",
            "Unlimited revisions",
            "Delivered in PDF & DOCX formats"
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
              <FileText className="w-6 h-6 text-primary" />
            </div>
          </div>

          <h3 className="text-xl font-bold mb-3">
            Who should use this service?
          </h3>

          <p className="text-muted max-w-2xl mx-auto">
            ✔ Students & fresh graduates <br />
            ✔ Job seekers & professionals <br />
            ✔ Career switchers <br />
            ✔ International applicants
          </p>
        </div>

        {/* Request Form */}
        <ServiceRequestForm serviceType="cv" />

      </div>
    </div>
  );
};

export default CVService;
