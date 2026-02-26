import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../routes/routes'; 
import { UserPlus, Mail, Lock, User, Phone, Loader2 } from 'lucide-react';

const Register: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState(''); // ✅ Added phone state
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
      const fullName = `${firstName} ${lastName}`;
      
      // ✅ LOGIC: Pass email as username (1st arg) and email (3rd arg)
      // Note: If your backend needs the phone number, ensure the register function 
      // in AuthContext or the backend API is updated to accept it.
      await register(email, fullName, email, password);

      // ✅ Redirect to OTP and pass email to display correctly
      navigate(ROUTES.VERIFYOTP, { 
        state: { 
            username: email, 
            email: email 
        } 
      });
      
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.');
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

        {error && (
          <div className="bg-red-50 dark:bg-red-500/10 text-red-600 text-xs font-bold p-4 rounded-2xl border border-red-100 dark:border-red-500/20">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text" placeholder="First Name" required 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl outline-none text-sm font-bold dark:text-white transition-all"
                  value={firstName} onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <input
                type="text" placeholder="Last Name" required 
                className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl outline-none text-sm font-bold dark:text-white transition-all"
                value={lastName} onChange={(e) => setLastName(e.target.value)}
              />
            </div>

            {/* ✅ Phone Number Field */}
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="tel" placeholder="Phone Number" required 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl outline-none text-sm font-bold dark:text-white transition-all"
                value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>

            {/* Email Field */}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="email" placeholder="Email Address" required 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl outline-none text-sm font-bold dark:text-white transition-all"
                value={email} onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password Fields */}
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="password" placeholder="Create Password" required 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl outline-none text-sm font-bold dark:text-white transition-all"
                value={password} onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <input
              type="password" placeholder="Confirm Password" required 
              className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl outline-none text-sm font-bold dark:text-white transition-all"
              value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
            />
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