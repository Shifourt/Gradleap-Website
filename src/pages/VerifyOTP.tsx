import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../routes/routes';
import { ShieldCheck, Loader2 } from 'lucide-react';

const VerifyOtp: React.FC = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resending, setResending] = useState(false);
  
  const { verifyOtp, resendOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const username = location.state?.username || '';
  const email = location.state?.email || '';

  useEffect(() => {
    // 🔍 DEBUG LOG: See what the previous page passed to this screen
    console.log("VerifyOTP Mount State:", { username, email });
    
    if (!username) {
      navigate(ROUTES.REGISTER);
    }
  }, [username, navigate, email]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (otp.length < 4) {
      setError('Please enter a valid OTP.');
      return;
    }

    setIsLoading(true);

    try {
      // 🔍 DEBUG LOG: See exactly what is being sent to AuthContext
      console.log("Submitting Verification:", { sendingUsername: username, otpEntered: otp });
      
      await verifyOtp(username, otp);
      navigate(ROUTES.DASHBOARD);
    } catch (err: any) {
      console.error("Verification Error Response:", err.response?.data);
      setError(err.response?.data?.detail || 'Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!resendOtp) {
      alert("Resend OTP function is missing in AuthContext!");
      return;
    }
    
    setResending(true);
    try {
      console.log("Resending OTP for username:", username);
      await resendOtp(username);
      alert("A new code has been sent to your email!");
    } catch (err: any) {
      console.error("Resend Error Response:", err.response?.data);
      alert("Failed to resend code. Please try again later.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-50 dark:bg-slate-950 py-12 px-4 transition-colors">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800">
        
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-primary/10 text-primary mb-6">
            <ShieldCheck size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Verification</h2>
          <p className="mt-3 text-sm text-slate-500 font-medium">
            We've sent a 4-digit code to your registered email. <br />
            {email && <span className="font-bold text-primary mt-1 block">{email}</span>}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-500/10 text-red-600 text-xs font-bold p-4 rounded-2xl border border-red-100 dark:border-red-500/20 animate-pulse">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="0000"
              required
              maxLength={4}
              className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl py-5 text-center text-3xl tracking-[1rem] font-black text-slate-900 dark:text-white outline-none transition-all"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 hover:bg-slate-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Verify & Activate'}
          </button>
        </form>

        <div className="text-center">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
            Didn't receive a code?
          </p>
          <button 
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="text-primary font-black hover:underline mt-2 uppercase text-[10px] tracking-[0.2em] disabled:opacity-30"
          >
            {resending ? "Sending..." : "Resend OTP"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;