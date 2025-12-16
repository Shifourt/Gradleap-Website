import React, { useState } from 'react';

const ConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Study Abroad',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you! We will contact you shortly.");
    setFormData({ name: '', email: '', phone: '', interest: 'Study Abroad', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
      <h3 className="text-2xl font-bold mb-6 text-slate-800">Book Your Free Session</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input 
            required 
            type="text" 
            name="name" 
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-pastel-accent focus:ring-2 focus:ring-pastel-accent/50 outline-none transition" 
            placeholder="John Doe" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
          <input 
            required 
            type="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-pastel-accent focus:ring-2 focus:ring-pastel-accent/50 outline-none transition" 
            placeholder="john@example.com" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
          <input 
            required 
            type="tel" 
            name="phone" 
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-pastel-accent focus:ring-2 focus:ring-pastel-accent/50 outline-none transition" 
            placeholder="+1 (555) 000-0000" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">I am interested in</label>
          <select 
            name="interest" 
            value={formData.interest}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-pastel-accent focus:ring-2 focus:ring-pastel-accent/50 outline-none transition bg-white"
          >
            <option>Study Abroad</option>
            <option>Work Abroad</option>
            <option>University Selection</option>
            <option>Visa Assistance</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
          <textarea 
            name="message" 
            rows={4} 
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-pastel-accent focus:ring-2 focus:ring-pastel-accent/50 outline-none transition" 
            placeholder="Tell us about your goals..."
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="w-full px-8 py-4 bg-primary text-white rounded-xl font-semibold gap-2 hover:bg-secondary"
        >
          Submit Request
        </button>
      </div>
    </form>
  );
};

export default ConsultationForm;