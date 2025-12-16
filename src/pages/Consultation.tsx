import React from 'react';
import ConsultationForm from '../components/ConsultationForm';

const Consultation: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-light dark:bg-dark py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="w-full max-w-4xl">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
            <span className="font-bold text-2xl">G</span>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-200 transition-colors">
            Book Your Free Session
          </h1>

          <p className="mt-3 text-lg text-muted transition-colors max-w-2xl mx-auto">
            Speak to our certified education counsellors and build your personalized
            roadmap for studying abroad. No hidden charges.
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-2xl mx-auto bg-card dark:bg-card-dark p-10 rounded-2xl shadow-xl border border-default transition-colors">
          <ConsultationForm />
        </div>
      </div>
    </div>
  );
};

export default Consultation;
