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
    <form className="card border-default p-8 space-y-6" onSubmit={handleSubmit}>
      <h3 className="text-2xl font-bold">Book Your Free Session</h3>

      {/* Full Name */}
      <div>
        <label className="block text-sm font-medium mb-1">Full Name</label>
        <input
          required
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Doe"
          className="input-field"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-1">Email Address</label>
        <input
          required
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="john@example.com"
          className="input-field"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium mb-1">Phone Number</label>
        <input
          required
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1 (555) 000-0000"
          className="input-field"
        />
      </div>

      {/* Interest */}
      <div>
        <label className="block text-sm font-medium mb-1">I am interested in</label>
        <select
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          className="input-field bg-background"
        >
          <option>Study Abroad</option>
          <option>Work Abroad</option>
          <option>University Selection</option>
          <option>Visa Assistance</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium mb-1">Message</label>
        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your goals..."
          className="input-field"
        ></textarea>
      </div>

      {/* Submit */}
      <button type="submit" className="btn-primary w-full">
        Submit Request
      </button>
    </form>
  );
};

export default ConsultationForm;
