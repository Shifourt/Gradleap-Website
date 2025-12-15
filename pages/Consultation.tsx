import React from 'react';
import ConsultationForm from '../components/ConsultationForm';

const Consultation: React.FC = () => {
  return (
    <div className="min-h-screen bg-pastel-bg pt-10 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-4xl font-bold text-slate-800 mb-4">Book Your Free Session</h1>
            <p className="text-lg text-slate-600">
                Speak to our certified education counsellors to build your roadmap for studying abroad. No hidden charges.
            </p>
        </div>
        <div className="max-w-2xl mx-auto">
            <ConsultationForm />
        </div>
      </div>
    </div>
  );
};

export default Consultation;