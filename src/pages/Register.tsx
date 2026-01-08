import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// Assuming you'll add VERIFY_OTP to your routes
const VERIFY_OTP_ROUTE = '/verify-otp'; 

const Register: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState(''); // New state for username
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);

    try {
      // 1. Combine names for the 'name' field
      const fullName = `${firstName} ${lastName}`;
      
      // 2. Call register with the new signature: (username, name, email, password)
      // We use phoneNumber as the username
      await register(phoneNumber, fullName, email, password);

      // 3. Success! Redirect to OTP page and pass the phone number in state 
      // so the OTP page knows which user to verify
      navigate(VERIFY_OTP_ROUTE, { state: { username: phoneNumber } });
      
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-light dark:bg-dark py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-card dark:bg-card-dark p-10 rounded-2xl shadow-xl border border-default">
        
        <div className="text-center">
          <h2 className="text-3xl font-bold dark:text-slate-200">Create an account</h2>
          <p className="mt-2 text-sm text-muted">Join and start your journey</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text" placeholder="First name" required className="input-field"
                value={firstName} onChange={(e) => setFirstName(e.target.value)}
              />
              <input
                type="text" placeholder="Last name" required className="input-field"
                value={lastName} onChange={(e) => setLastName(e.target.value)}
              />
            </div>

            {/* NEW: Phone Number Input acting as Username */}
            <input
              type="text"
              placeholder="Phone Number (e.g. 017XXXXXXXX)"
              required
              className="input-field"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />

            <input
              type="email" placeholder="Email address" required className="input-field"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password" placeholder="Password" required className="input-field"
              value={password} onChange={(e) => setPassword(e.target.value)}
            />

            <input
              type="password" placeholder="Confirm password" required className="input-field"
              value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button type="submit" disabled={isLoading} className="btn-primary w-full">
            {isLoading ? 'Creating account...' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;