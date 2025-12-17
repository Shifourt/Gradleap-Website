import React from "react";
import { Briefcase, CheckCircle, Layout, Code, Palette } from "lucide-react";
import ServiceHero from "../../components/career/ServiceHero";
import ServiceRequestForm from "../../components/career/ServiceRequestForm";

const PortfolioService: React.FC = () => {
  return (
    <div className="min-h-screen bg-light dark:bg-dark pt-12 pb-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <ServiceHero
          title="Portfolio Development"
          subtitle="Showcase your work professionally and make a strong first impression."
        />

        {/* Overview */}
        <div className="max-w-3xl mx-auto mb-14 text-center text-muted">
          <p>
            A strong portfolio demonstrates your skills, experience, and problem-solving ability.
            We help you create a clean, structured, and visually appealing portfolio that highlights
            your strengths and attracts recruiters or clients.
          </p>
        </div>

        {/* Key Benefits */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">
          {[
            "Custom portfolio structure & layout",
            "Project case study writing",
            "Modern UI & clean design",
            "Optimized for recruiters & clients",
            "Personal branding focused",
            "Review & improvement suggestions"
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

        {/* What We Build */}
        <div className="card max-w-4xl mx-auto mb-20 p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
          </div>

          <h3 className="text-xl font-bold mb-3">
            What we build for you
          </h3>

          <p className="text-muted max-w-2xl mx-auto leading-relaxed">
            ✔ Personal portfolio websites <br />
            ✔ GitHub & project showcase optimization <br />
            ✔ UX/UI & design portfolios <br />
            ✔ Case studies & storytelling <br />
            ✔ Resume-linked portfolio structure
          </p>
        </div>

        {/* Portfolio Types */}
        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
          {[
            {
              icon: <Code className="w-5 h-5 text-primary" />,
              title: "Developer Portfolio",
              text: "Showcase your projects, tech stack, GitHub, and problem-solving approach."
            },
            {
              icon: <Palette className="w-5 h-5 text-primary" />,
              title: "Design Portfolio",
              text: "Present visual work, design thinking, and creative processes professionally."
            },
            {
              icon: <Layout className="w-5 h-5 text-primary" />,
              title: "General Portfolio",
              text: "Perfect for students, freelancers, and professionals across industries."
            }
          ].map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-default shadow-sm text-center"
            >
              <div className="flex justify-center mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  {item.icon}
                </div>
              </div>
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-muted">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Request Form */}
        <ServiceRequestForm serviceType="portfolio" />

      </div>
    </div>
  );
};

export default PortfolioService;
