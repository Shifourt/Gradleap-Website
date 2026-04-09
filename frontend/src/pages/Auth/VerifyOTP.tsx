import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../routes/routes';
import { ShieldCheck, Loader2, Timer, AlertCircle } from 'lucide-react';
import { storage } from '../../utils/storage';
import { useNotification } from '../../components/NotificationContext';

// Configuration Constants
const COOLDOWN_SECONDS = 120;
const MAX_RESEND_ATTEMPTS = 3;

const VerifyOtp: React.FC = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resending, setResending] = useState(false);

  // Rate Limiting States
  const [timeLeft, setTimeLeft] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const { verifyOtp, resendOtp } = useAuth();
  const { showNotification } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const username = location.state?.username || '';
  const email = location.state?.email || '';
  const remember = location.state?.remember ?? true;

  // 1. Initial Load & LocalStorage Sync
  useEffect(() => {
    if (!username) {
      navigate(ROUTES.REGISTER);
      return;
    }

    // Check storage for existing limits tied to this username
    const savedAttempts = parseInt(storage.get(`otp_attempts_${username}`) || '0', 10);
    const lastSentTime = parseInt(storage.get(`otp_last_sent_${username}`) || '0', 10);

    setAttempts(savedAttempts);

    if (lastSentTime) {
      const secondsPassed = Math.floor((Date.now() - lastSentTime) / 1000);
      if (secondsPassed < COOLDOWN_SECONDS) {
        setTimeLeft(COOLDOWN_SECONDS - secondsPassed);
      }
    }
  }, [username, navigate]);

  // 2. Countdown Timer Logic
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (otp.length < 4) {
      setError('Please enter a valid OTP.');
      return;
    }

    setIsLoading(true);

    try {
      await verifyOtp(username, otp, remember);

      // Clear limits on successful verification
      storage.remove(`otp_attempts_${username}`);
      storage.remove(`otp_last_sent_${username}`);

      navigate(ROUTES.DASHBOARD);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!resendOtp) {
      showNotification("Resend OTP function is missing in AuthContext!", "error");
      return;
    }

    if (attempts >= MAX_RESEND_ATTEMPTS) {
      setError("Maximum resend limit reached. Please contact support or try again later.");
      return;
    }

    setResending(true);
    setError('');

    try {
      await resendOtp(username);

      // Update limits and timer
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setTimeLeft(COOLDOWN_SECONDS);

      // Save to local storage to persist across refreshes
      storage.set(`otp_attempts_${username}`, newAttempts.toString());
      storage.set(`otp_last_sent_${username}`, Date.now().toString());

      showNotification("A new code has been sent to your email!", "success");
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to resend code. Please try again later.");
    } finally {
      setResending(false);
    }
  };

  // Determine button state and text
  const isResendDisabled = resending || timeLeft > 0 || attempts >= MAX_RESEND_ATTEMPTS;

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
          <div className="bg-red-50 dark:bg-red-500/10 text-red-600 text-xs font-bold p-4 rounded-2xl border border-red-100 dark:border-red-500/20 animate-pulse flex items-start gap-2 text-left">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{error}</span>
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

        <div className="text-center pt-4 border-t border-slate-100 dark:border-slate-800 mt-8">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-3">
            Didn't receive a code?
          </p>

          <button
            type="button"
            onClick={handleResend}
            disabled={isResendDisabled}
            className={`flex items-center justify-center gap-2 mx-auto font-black uppercase text-xs tracking-widest transition-colors
                ${isResendDisabled
                ? 'text-slate-400 cursor-not-allowed'
                : 'text-primary hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            {resending ? (
              <>Sending...</>
            ) : attempts >= MAX_RESEND_ATTEMPTS ? (
              <span className="text-rose-500">Maximum Limits Reached</span>
            ) : timeLeft > 0 ? (
              <>
                <Timer size={14} className="animate-pulse" />
                Resend available in {timeLeft}s
              </>
            ) : (
              <>Resend OTP</>
            )}
          </button>

          {/* Visual indicator of attempts left */}
          {attempts > 0 && attempts < MAX_RESEND_ATTEMPTS && (
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-3">
              {MAX_RESEND_ATTEMPTS - attempts} attempts remaining
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;