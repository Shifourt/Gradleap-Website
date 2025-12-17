import React from "react";
import { Video, CheckCircle, Mic, Camera } from "lucide-react";
import ServiceHero from "../../components/career/ServiceHero";
import ServiceRequestForm from "../../components/career/ServiceRequestForm";

const VideoResumeService: React.FC = () => {
  return (
    <div className="min-h-screen bg-light dark:bg-dark pt-12 pb-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <ServiceHero
          title="Video Resume Creation"
          subtitle="Stand out to recruiters with a professional, engaging video resume."
        />

        {/* Overview */}
        <div className="max-w-3xl mx-auto mb-14 text-center text-muted">
          <p>
            A video resume allows recruiters to understand your personality,
            communication skills, and confidence beyond a traditional CV.
            We help you script, structure, and present a polished video resume
            tailored to your career goals.
          </p>
        </div>

        {/* Key Benefits */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">
          {[
            "Professionally written video script",
            "Clear structure & talking points",
            "Guidance on camera presence",
            "Optimized for recruiters & LinkedIn",
            "Personal branding focused",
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

        {/* What We Help With */}
        <div className="card max-w-4xl mx-auto mb-20 p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Video className="w-6 h-6 text-primary" />
            </div>
          </div>

          <h3 className="text-xl font-bold mb-3">
            What we help you with
          </h3>

          <p className="text-muted max-w-2xl mx-auto leading-relaxed">
            ✔ Script writing & delivery guidance <br />
            ✔ Camera framing, lighting & background tips <br />
            ✔ Voice modulation & confidence building <br />
            ✔ Industry-specific messaging <br />
            ✔ Recruiter-friendly length & format
          </p>
        </div>

        {/* Optional Tips Section */}
        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
          {[
            {
              icon: <Camera className="w-5 h-5 text-primary" />,
              title: "Camera Setup",
              text: "Learn the best camera angles, lighting, and background for a professional look."
            },
            {
              icon: <Mic className="w-5 h-5 text-primary" />,
              title: "Audio Quality",
              text: "Ensure clear audio delivery using proper microphone placement and speaking pace."
            },
            {
              icon: <Video className="w-5 h-5 text-primary" />,
              title: "Presentation",
              text: "Present your experience confidently with structured storytelling."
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
        <ServiceRequestForm serviceType="video-resume" />

      </div>
    </div>
  );
};

export default VideoResumeService;
