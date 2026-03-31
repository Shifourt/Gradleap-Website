import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../routes/routes'; 
import { UserPlus, Mail, Lock, User, Phone, Loader2, AlertCircle } from 'lucide-react';

const Register: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (setter: (val: string) => void, field: string, value: string) => {
    setter(value);
    if (fieldErrors[field]) {
      const newErrors = { ...fieldErrors };
      delete newErrors[field];
      setFieldErrors(newErrors);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');
    setFieldErrors({});

    if (password !== confirmPassword) {
      setFieldErrors({ confirmPassword: 'Passwords do not match.' });
      return;
    }

    setIsLoading(true);

    try {
      const fullName = `${firstName} ${lastName}`;
      // Sending data to register; backend will use email as username and store phone in profile
      await register(fullName, phoneNumber, email, password);

      // Navigate to OTP and pass email as the primary account identifier
      navigate(ROUTES.VERIFYOTP, { 
        state: { username: email, email: email } 
      });
      
    } catch (err: any) {
      const data = err.response?.data;
      const detail = data?.detail;

      // ✅ FIX 1: Safely handle both String "False" and Boolean false
      if (detail && typeof detail === 'object' && (detail.is_active === "False" || detail.is_active === false)) {
         navigate(ROUTES.VERIFYOTP, { state: { username: email, email: email } });
         return;
      }

      // Map Backend Errors to Fields
      if (data && typeof data === 'object') {
        const mappedErrors: Record<string, string> = {};
        
        Object.keys(data).forEach(key => {
            if (Array.isArray(data[key])) {
                // ✅ FIX 2: If backend sends "phone_number" or "phone", map it to the "username" UI field
                const fieldKey = (key === 'phone_number' || key === 'phone') ? 'username' : key;
                mappedErrors[fieldKey] = data[key][0];
            }
        });

        if (Object.keys(mappedErrors).length > 0) {
            setFieldErrors(mappedErrors);
            setGeneralError('Registration failed. Please correct the highlighted fields.');
        } else if (typeof detail === 'string') {
            setGeneralError(detail);
        } else {
            setGeneralError('Registration failed. Please try again.');
        }
      } else {
        setGeneralError('Network error or registration failed. Please try again.');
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
            <UserPlus size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Create Account</h2>
          <p className="mt-2 text-sm text-slate-500 font-medium">Join GradLeap and start your journey</p>
        </div>

        {generalError && (
          <div className="bg-red-50 dark:bg-red-500/10 text-red-600 text-xs font-bold p-4 rounded-2xl border border-red-100 dark:border-red-500/20 flex items-center gap-2">
            <AlertCircle size={16} /> {generalError}
          </div>
        )}

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-4">
            
            {/* Name Fields - ✅ FIX 3: Last Name is now fully responsive and maps errors correctly */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="relative">
                  <User className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${fieldErrors.first_name ? 'text-red-500' : 'text-slate-400'}`} size={18} />
                  <input 
                    type="text" placeholder="First Name" required 
                    className={`w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 rounded-2xl outline-none text-sm font-bold dark:text-white transition-all ${fieldErrors.first_name ? 'border-red-500' : 'border-transparent focus:border-primary'}`}
                    value={firstName} onChange={(e) => handleInputChange(setFirstName, 'first_name', e.target.value)} 
                  />
                </div>
                {fieldErrors.first_name && <p className="text-[10px] text-red-500 font-bold ml-2 uppercase">{fieldErrors.first_name}</p>}
              </div>

              <div className="space-y-1">
                <div className="relative">
                  <User className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${fieldErrors.last_name ? 'text-red-500' : 'text-slate-400'}`} size={18} />
                  <input 
                    type="text" placeholder="Last Name" required 
                    className={`w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 rounded-2xl outline-none text-sm font-bold dark:text-white transition-all ${fieldErrors.last_name ? 'border-red-500' : 'border-transparent focus:border-primary'}`}
                    value={lastName} onChange={(e) => handleInputChange(setLastName, 'last_name', e.target.value)} 
                  />
                </div>
                {fieldErrors.last_name && <p className="text-[10px] text-red-500 font-bold ml-2 uppercase">{fieldErrors.last_name}</p>}
              </div>
            </div>

            {/* Phone Field */}
            <div className="space-y-1">
              <div className="relative">
                <Phone className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${fieldErrors.phone ? 'text-red-500' : 'text-slate-400'}`} size={18} />
                <input 
                  type="tel" placeholder="Phone Number" required 
                  className={`w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 rounded-2xl outline-none text-sm font-bold dark:text-white transition-all ${fieldErrors.phone ? 'border-red-500' : 'border-transparent focus:border-primary'}`}
                  value={phoneNumber} onChange={(e) => handleInputChange(setPhoneNumber, 'phone', e.target.value)} 
                />
              </div>
              {fieldErrors.phone && <p className="text-[10px] text-red-500 font-bold ml-2 uppercase">{fieldErrors.phone}</p>}
            </div>

            {/* Email Field */}
            <div className="space-y-1">
              <div className="relative">
                <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${fieldErrors.email ? 'text-red-500' : 'text-slate-400'}`} size={18} />
                <input 
                  type="email" placeholder="Email Address" required 
                  className={`w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 rounded-2xl outline-none text-sm font-bold dark:text-white transition-all ${fieldErrors.email ? 'border-red-500' : 'border-transparent focus:border-primary'}`}
                  value={email} onChange={(e) => handleInputChange(setEmail, 'email', e.target.value)} 
                />
              </div>
              {fieldErrors.email && <p className="text-[10px] text-red-500 font-bold ml-2 uppercase">{fieldErrors.email}</p>}
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="relative">
                <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${fieldErrors.password ? 'text-red-500' : 'text-slate-400'}`} size={18} />
                <input 
                  type="password" placeholder="Create Password" required 
                  className={`w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 rounded-2xl outline-none text-sm font-bold dark:text-white transition-all ${fieldErrors.password ? 'border-red-500' : 'border-transparent focus:border-primary'}`}
                  value={password} onChange={(e) => handleInputChange(setPassword, 'password', e.target.value)} 
                />
              </div>
              {fieldErrors.password && <p className="text-[10px] text-red-500 font-bold ml-2 uppercase">{fieldErrors.password}</p>}
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-1">
              <div className="relative">
                <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${fieldErrors.confirmPassword ? 'text-red-500' : 'text-slate-400'}`} size={18} />
                <input 
                  type="password" placeholder="Confirm Password" required 
                  className={`w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 rounded-2xl outline-none text-sm font-bold dark:text-white transition-all ${fieldErrors.confirmPassword ? 'border-red-500' : 'border-transparent focus:border-primary'}`}
                  value={confirmPassword} onChange={(e) => handleInputChange(setConfirmPassword, 'confirmPassword', e.target.value)} 
                />
              </div>
              {fieldErrors.confirmPassword && <p className="text-[10px] text-red-500 font-bold ml-2 uppercase">{fieldErrors.confirmPassword}</p>}
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading} 
            className="w-full bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 hover:bg-slate-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Create account'}
          </button>
        </form>

        <div className="text-center">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Already have an account? 
                <button onClick={() => navigate(ROUTES.LOGIN)} className="ml-2 text-primary hover:underline">Log In</button>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Register;