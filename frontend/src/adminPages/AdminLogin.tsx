import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Loader2, AlertCircle, ShieldCheck } from 'lucide-react';

export const AdminLogin: React.FC = () => {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const result = await login(identifier, password);

            if (result?.unverified) {
                setError('Account is unverified. Please verify your account first.');
                return;
            }

            // The login was successful, now check if role is allowed
            // We need to get the user from storage or context since it was just set
            const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
            const allowedRoles = ['SUPERADMIN', 'STAFF', 'INSTRUCTOR'];

            if (savedUser.role && allowedRoles.includes(savedUser.role)) {
                if (savedUser.role.toUpperCase() === 'INSTRUCTOR') {
                    navigate('/courses', { replace: true });
                } else {
                    navigate('/', { replace: true });
                }
            } else {
                setError('Access Denied. You do not have permission to access the control center.');
            }
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Invalid credentials. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
            <div className="max-w-md w-full space-y-8 bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-800">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-blue-500/10 text-blue-500 mb-6">
                        <ShieldCheck size={32} />
                    </div>
                    <h2 className="text-3xl font-black text-white tracking-tighter">Control Center</h2>
                    <p className="mt-2 text-sm text-slate-500 font-medium">Authorized Personnel Only</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 text-red-500 text-xs font-bold p-4 rounded-2xl border border-red-500/20 flex items-center gap-2">
                        <AlertCircle size={16} /> {error}
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="text"
                                required
                                placeholder="Admin Username or Email"
                                className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none text-sm font-bold text-white transition-all"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="password"
                                required
                                placeholder="Password"
                                className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none text-sm font-bold text-white transition-all"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-blue-600 text-white h-16 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-blue-900/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                        {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Login to Dashboard'}
                    </button>
                </form>

                <div className="text-center pt-4">
                    <button
                        onClick={() => window.location.href = '/'}
                        className="text-xs font-bold text-slate-500 uppercase tracking-widest hover:text-white transition-colors"
                    >
                        Back to Main Site
                    </button>
                </div>
            </div>
        </div>
    );
};
