import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Hammer, Terminal, Cpu, Lock, User, Loader2, AlertCircle, ShieldCheck, ChevronRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const UnderDevelopment: React.FC = () => {
    const { login } = useAuth();
    const [showLogin, setShowLogin] = useState(false);
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            const res = await login(identifier, password);
            if (res?.unverified) {
                setError("Account unverified.");
                return;
            }
            // Force reload to let MaintenanceMode re-evaluate role
            window.location.reload();
        } catch (err: any) {
            setError("Invalid staff credentials.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 overflow-hidden relative font-sans">

            {/* Dynamic Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[140px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[140px] rounded-full animate-pulse" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
            </div>

            <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Side: Status & Message */}
                <div className="text-center lg:text-left">
                    <m.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-500 mb-8"
                    >
                        <ShieldCheck size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">System Maintenance</span>
                    </m.div>

                    <m.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] mb-6"
                    >
                        GRADLEAP IS <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">UPGRADING.</span>
                    </m.h1>

                    <m.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-slate-400 font-medium mb-10 leading-relaxed max-w-md"
                    >
                        We are performing essential system updates from <span className="text-white font-bold">April 1st to April 5th (9:00 PM)</span>.
                        The platform will be back online shortly with enhanced performance.
                    </m.p>

                    <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                        <div className="flex items-center gap-4 bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-4 rounded-3xl">
                            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                                <Hammer size={20} />
                            </div>
                            <div>
                                <div className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Target Resolution</div>
                                <div className="text-white font-bold">Saturday, 9:00 PM</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Action/Login */}
                <m.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-slate-900/40 backdrop-blur-3xl border border-slate-800 p-8 md:p-12 rounded-[3.5rem] shadow-2xl relative group"
                >
                    <AnimatePresence mode="wait">
                        {!showLogin ? (
                            <m.div
                                key="status"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="text-center"
                            >
                                <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-2xl shadow-blue-500/20 mb-8">
                                    <Cpu size={32} className="animate-spin-slow" />
                                </div>
                                <h3 className="text-2xl font-black text-white mb-4">Under Construction</h3>
                                <p className="text-slate-500 text-sm font-medium mb-10">Access is currently restricted to authorized staff only.</p>

                                <button
                                    onClick={() => setShowLogin(true)}
                                    className="w-full h-16 bg-white text-slate-900 rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all hover:bg-blue-500 hover:text-white"
                                >
                                    <Lock size={16} /> Staff Entrance
                                </button>
                            </m.div>
                        ) : (
                            <m.div
                                key="login"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-2xl font-black text-white">Staff Login</h3>
                                    <button onClick={() => setShowLogin(false)} className="text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors">Cancel</button>
                                </div>

                                {error && (
                                    <div className="bg-red-500/10 text-red-500 text-[10px] font-black uppercase p-4 rounded-2xl border border-red-500/20 mb-6 flex items-center gap-2 tracking-widest">
                                        <AlertCircle size={14} /> {error}
                                    </div>
                                )}

                                <form onSubmit={handleLogin} className="space-y-4">
                                    <div className="relative">
                                        <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                        <input
                                            type="text"
                                            placeholder="Username"
                                            required
                                            className="w-full bg-slate-800/40 border border-slate-700/50 pl-14 pr-6 py-5 rounded-2xl text-white outline-none focus:border-blue-500 transition-all font-bold text-sm"
                                            value={identifier}
                                            onChange={(e) => setIdentifier(e.target.value)}
                                        />
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            required
                                            className="w-full bg-slate-800/40 border border-slate-700/50 pl-14 pr-6 py-5 rounded-2xl text-white outline-none focus:border-blue-500 transition-all font-bold text-sm"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full h-16 bg-blue-600 text-white rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-xl shadow-blue-600/20 group disabled:opacity-50"
                                    >
                                        {isLoading ? <Loader2 size={20} className="animate-spin" /> : (
                                            <>Verify Identity <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
                                        )}
                                    </button>
                                </form>
                            </m.div>
                        )}
                    </AnimatePresence>
                </m.div>

            </div>
        </div>
    );
};

export default UnderDevelopment;