import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../routes/routes';

const VerifyOtp: React.FC = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { verifyOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Get the username passed from Register or Login page
  const username = location.state?.username || '';

  // Safety check: If someone tries to visit this page directly without a username
  useEffect(() => {
    if (!username) {
      navigate(ROUTES.REGISTER);
    }
  }, [username, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (otp.length < 4) {
      setError('Please enter a valid OTP.');
      return;
    }

    setIsLoading(true);

    try {
      await verifyOtp(username, otp);
      // On success, AuthContext sets the user and token
      // Redirect to Dashboard
      navigate(ROUTES.DASHBOARD);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-light dark:bg-dark py-12 px-4 transition-colors">
      <div className="max-w-md w-full space-y-8 bg-card dark:bg-card-dark p-10 rounded-2xl shadow-xl border border-default">
        
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
            <span className="font-bold text-2xl">V</span>
          </div>
          <h2 className="text-3xl font-bold dark:text-slate-200">Verify OTP</h2>
          <p className="mt-2 text-sm text-muted">
            Enter the code sent to <span className="font-semibold text-primary">{username}</span>
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              required
              maxLength={6}
              className="input-field text-center text-2xl tracking-[1rem] font-bold"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} // Only allow numbers
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full h-12 flex items-center justify-center"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              'Verify & Activate'
            )}
          </button>
        </form>

        <div className="text-center text-sm">
          <p className="text-muted">
            Didn't receive a code? <br />
            <button 
              onClick={() => alert("Ask the backend dev for the code since SMS is pending!")}
              className="text-primary font-medium hover:underline mt-2"
            >
              Resend OTP
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;