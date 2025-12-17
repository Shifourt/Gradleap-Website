import React from "react";
import { GraduationCap, CheckCircle } from "lucide-react";
import ServiceHero from "../../components/career/ServiceHero";
import ServiceRequestForm from "../../components/career/ServiceRequestForm";

const SOPService: React.FC = () => {
  return (
    <div className="min-h-screen bg-light dark:bg-dark pt-12 pb-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <ServiceHero
          title="Statement of Purpose (SOP) Writing"
          subtitle="Well-structured, persuasive SOPs that strengthen your university and visa applications."
        />

        {/* Overview */}
        <div className="max-w-3xl mx-auto mb-14 text-center text-muted">
          <p>
            Your Statement of Purpose is one of the most important parts of your
            academic and visa application. We help you clearly express your
            academic journey, goals, motivation, and suitability in a compelling
            and professional narrative.
          </p>
        </div>

        {/* Key Benefits */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">
          {[
            "University & program-specific SOP",
            "Clear academic and career goals",
            "Visa-friendly structure",
            "Plagiarism-free & original content",
            "Strong opening & impactful conclusion",
            "Multiple revision rounds included"
          ].map((benefit) => (
            <div
              key={benefit}
              className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-default shadow-sm"
            >
              <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
              <span className="text-sm font-medium text-gray-900 dark:text-slate-200">
                {benefit}
              </span>
            </div>
          ))}
        </div>

        {/* Who This Service Is For */}
        <div className="card max-w-4xl mx-auto mb-20 p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
          </div>

          <h3 className="text-xl font-bold mb-3">
            Who should use this service?
          </h3>

          <p className="text-muted max-w-2xl mx-auto leading-relaxed">
            ✔ Students applying for Bachelor’s, Master’s, or PhD programs <br />
            ✔ Scholarship applicants <br />
            ✔ Study visa applicants <br />
            ✔ Career switchers entering a new academic field
          </p>
        </div>

        {/* Request Form */}
        <ServiceRequestForm serviceType="sop" />

      </div>
    </div>
  );
};

export default SOPService;
