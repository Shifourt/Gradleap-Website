import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../routes/routes';
import { User, Lock, Loader2, AlertCircle } from 'lucide-react';

const Login: React.FC = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [remember, setRemember] = useState(true);
  const { login, resendOtp } = useAuth(); 
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = (location.state as { redirectTo?: string })?.redirectTo || ROUTES.HOME;

  const handleInputChange = (setter: (val: string) => void, field: string, value: string) => {
    setter(value);
    // Clear both specific and general errors when user tries to fix it
    setGeneralError('');
    if (fieldErrors[field] || fieldErrors.auth) {
      const newErrors = { ...fieldErrors };
      delete newErrors[field];
      delete newErrors.auth; // Clear the "dual-highlight" error
      setFieldErrors(newErrors);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');
    setFieldErrors({});
    setIsLoading(true);

    try {
      const result = await login(identifier, password, remember);

      if (result?.unverified) {
        try {
          await resendOtp(identifier);
        } catch (resendError) {
          console.error("Failed to auto-resend OTP", resendError);
        }
        navigate(ROUTES.VERIFYOTP, { 
            state: { username: identifier, email: identifier, remember } 
        });
        return;
      }

      navigate(redirectTo, { replace: true });
    } catch (err: any) {
      const data = err.response?.data;
      const detail = data?.detail;

      // 1. Intercept unverified account object
      if (detail && typeof detail === 'object' && detail.is_active === "False") {
         navigate(ROUTES.VERIFYOTP, { state: { username: identifier, email: identifier, remember } });
         return;
      }

      // 2. 🔥 IMPROVED ERROR MAPPING
      if (data && typeof data === 'object') {
        const mappedErrors: Record<string, string> = {};
        
        // Handle field-specific arrays if the backend sends them
        Object.keys(data).forEach(key => {
            if (Array.isArray(data[key])) {
                mappedErrors[key] = data[key][0];
            }
        });

        if (Object.keys(mappedErrors).length > 0) {
            setFieldErrors(mappedErrors);
            setGeneralError('Please check your login details.');
        } else if (typeof detail === 'string') {
            setGeneralError(detail);
            // ✅ Highlight both fields if it's a general "Invalid credentials" error
            setFieldErrors({ auth: 'invalid' }); 
        } else {
            setGeneralError('Invalid credentials. Please try again.');
            setFieldErrors({ auth: 'invalid' });
        }
      } else {
        setGeneralError('Invalid credentials. Please try again.');
        setFieldErrors({ auth: 'invalid' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800">
        
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-primary/10 text-primary mb-6">
            <User size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Welcome Back</h2>
          <p className="mt-2 text-sm text-slate-500 font-medium">Sign in to continue your learning journey</p>
        </div>

        {generalError && (
          <div className="bg-red-50 dark:bg-red-500/10 text-red-600 text-xs font-bold p-4 rounded-2xl border border-red-100 dark:border-red-500/20 flex items-center gap-2">
            <AlertCircle size={16} /> {generalError}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            
            {/* Identifier Field */}
            <div className="space-y-1">
              <div className="relative">
                <User className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${fieldErrors.auth || fieldErrors.username || fieldErrors.identifier ? 'text-red-500' : 'text-slate-400'}`} size={18} />
                <input
                  type="text" required placeholder="Username, Phone, or Email"
                  className={`w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 rounded-2xl outline-none text-sm font-bold dark:text-white transition-all ${fieldErrors.auth || fieldErrors.username || fieldErrors.identifier ? 'border-red-500' : 'border-transparent focus:border-primary'}`}
                  value={identifier}
                  onChange={(e) => handleInputChange(setIdentifier, 'identifier', e.target.value)}
                />
              </div>
              {(fieldErrors.username || fieldErrors.identifier) && (
                <p className="text-[10px] text-red-500 font-bold ml-2 uppercase">{fieldErrors.username || fieldErrors.identifier}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="relative">
                <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${fieldErrors.auth || fieldErrors.password ? 'text-red-500' : 'text-slate-400'}`} size={18} />
                <input
                  type="password" required placeholder="Password"
                  className={`w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 rounded-2xl outline-none text-sm font-bold dark:text-white transition-all ${fieldErrors.auth || fieldErrors.password ? 'border-red-500' : 'border-transparent focus:border-primary'}`}
                  value={password}
                  onChange={(e) => handleInputChange(setPassword, 'password', e.target.value)}
                />
              </div>
              {fieldErrors.password && (
                <p className="text-[10px] text-red-500 font-bold ml-2 uppercase">{fieldErrors.password}</p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex items-center">
              <input 
                id="remember-me" 
                type="checkbox" 
                className="h-4 w-4 text-primary focus:ring-primary border-slate-300 dark:border-slate-700 rounded transition-colors accent-primary" 
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label htmlFor="remember-me" className="ml-2 block text-xs font-bold text-slate-600 dark:text-slate-400 cursor-pointer">Remember me</label>
            </div>
            
            <button 
                type="button" 
                onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
                className="text-xs font-bold text-primary hover:underline hover:text-slate-900 transition-colors"
            >
                Forgot password?
            </button>
          </div>

          <button
            type="submit" disabled={isLoading}
            className="w-full bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 hover:bg-slate-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In'}
          </button>
        </form>

        <div className="text-center">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Don't have an account? 
                <button onClick={() => navigate(ROUTES.REGISTER)} className="ml-2 text-primary hover:underline">Register for free</button>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;