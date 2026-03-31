import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../routes/routes';
import { Mail, Loader2, AlertCircle, ArrowLeft, KeyRound } from 'lucide-react';

const ForgotPassword: React.FC = () => {
    const [identifier, setIdentifier] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const { requestPasswordReset } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await requestPasswordReset(identifier);
            setIsSent(true);
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isSent) {
        return (
            <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-50 dark:bg-slate-950 py-12 px-4 transition-colors">
                <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-600 mb-6">
                        <Mail size={32} />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Check Your Email</h2>
                    <p className="mt-4 text-sm text-slate-500 font-medium">
                        If an account exists for <span className="font-bold text-primary">{identifier}</span>, we've sent a 4-digit OTP to reset your password.
                    </p>
                    <button
                        onClick={() => navigate(ROUTES.RESET_PASSWORD, { state: { username: identifier } })}
                        className="w-full mt-8 bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 hover:bg-slate-900 transition-all flex items-center justify-center gap-3"
                    >
                        Enter OTP & Reset
                    </button>
                    <button
                        onClick={() => setIsSent(false)}
                        className="mt-6 text-xs font-bold text-slate-400 hover:text-primary transition-colors uppercase tracking-widest flex items-center justify-center gap-2 mx-auto"
                    >
                        <ArrowLeft size={14} /> Re-enter email
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-50 dark:bg-slate-950 py-12 px-4 transition-colors">
            <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-primary/10 text-primary mb-6">
                        <KeyRound size={32} />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Forgot Password?</h2>
                    <p className="mt-2 text-sm text-slate-500 font-medium tracking-tight">Enter your email or username to get a reset code</p>
                </div>

                {error && (
                    <div className="bg-red-50 dark:bg-red-500/10 text-red-600 text-xs font-bold p-4 rounded-2xl border border-red-100 dark:border-red-500/20 flex items-center gap-2">
                        <AlertCircle size={16} /> {error}
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                required
                                placeholder="Username or Email"
                                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl outline-none text-sm font-bold dark:text-white transition-all"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 hover:bg-slate-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                        {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Send Reset OTP'}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate(ROUTES.LOGIN)}
                        className="w-full text-xs font-bold text-slate-400 hover:text-primary transition-colors uppercase tracking-widest flex items-center justify-center gap-2"
                    >
                        <ArrowLeft size={14} /> Back to Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;
