import React, { useState } from "react";
import { useNotification } from "../NotificationContext";

interface Props {
  serviceType: "cv" | "cover-letter" | "sop" | "video-resume" | "portfolio";
}

const ServiceRequestForm: React.FC<Props> = ({ serviceType }) => {
  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      serviceType,
      ...formData,
    };

    console.log("SERVICE REQUEST:", payload);
    showNotification("Request submitted! (Check console)");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card border-default p-8 space-y-6 max-w-2xl mx-auto"
    >
      <h3 className="text-2xl font-bold">
        Request This Service
      </h3>

      {/* Full Name */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Full Name
        </label>
        <input
          required
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="John Doe"
          className="input-field"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Email Address
        </label>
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

      {/* Message */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Requirements / Message
        </label>
        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your requirements..."
          className="input-field"
        />
      </div>

      {/* Submit */}
      <button type="submit" className="btn-primary w-full">
        Submit Request
      </button>
    </form>
  );
};

export default ServiceRequestForm;
