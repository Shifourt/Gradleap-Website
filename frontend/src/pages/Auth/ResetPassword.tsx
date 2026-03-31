import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../routes/routes';
import { ShieldCheck, Loader2, Lock, AlertCircle, ArrowLeft } from 'lucide-react';

const ResetPassword: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { confirmPasswordReset } = useAuth();

    const [username] = useState(location.state?.username || '');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (otp.length < 4) {
            setError('Please enter the 4-digit OTP.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setIsLoading(true);

        try {
            await confirmPasswordReset(username, otp, newPassword);
            alert('Password reset successful! You can now login.');
            navigate(ROUTES.LOGIN);
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Invalid OTP or session expired.');
        } finally {
            setIsLoading(false);
        }
    };

    if (!username) {
        return (
            <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-50 dark:bg-slate-950 py-12 px-4 transition-colors">
                <div className="max-w-md w-full space-y-6 bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 text-center">
                   <AlertCircle size={48} className="text-amber-500 mx-auto" />
                   <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Invalid Request</h2>
                   <p className="text-sm text-slate-500 font-medium">Please start the password reset process again.</p>
                   <button
                        onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
                        className="w-full bg-primary text-white h-14 rounded-2xl font-black uppercase tracking-widest text-xs"
                   >
                        Go Back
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
                        <ShieldCheck size={32} />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Reset Password</h2>
                    <p className="mt-2 text-sm text-slate-500 font-medium">Secure your account with a new password</p>
                </div>

                {error && (
                    <div className="bg-red-50 dark:bg-red-500/10 text-red-600 text-xs font-bold p-4 rounded-2xl border border-red-100 dark:border-red-500/20 flex items-center gap-2">
                        <AlertCircle size={16} /> {error}
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">OTP Code</label>
                            <input
                                type="text"
                                placeholder="0000"
                                required
                                maxLength={4}
                                className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl py-4 text-center text-2xl tracking-[0.5rem] font-black text-slate-900 dark:text-white outline-none transition-all"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">New Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl outline-none text-sm font-bold dark:text-white transition-all"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Confirm Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-2xl outline-none text-sm font-bold dark:text-white transition-all"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 hover:bg-slate-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                        {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Save New Password'}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
                        className="w-full text-xs font-bold text-slate-400 hover:text-primary transition-colors uppercase tracking-widest flex items-center justify-center gap-2"
                    >
                        <ArrowLeft size={14} /> Back
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;
