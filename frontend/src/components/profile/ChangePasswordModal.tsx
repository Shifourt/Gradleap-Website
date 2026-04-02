import React, { useState } from 'react';
import { X, Lock, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../NotificationContext';

interface ChangePasswordModalProps {
  closeModal: () => void;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ closeModal }) => {
  const { changePassword } = useAuth();
  const { showNotification } = useNotification();
  
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic Validation
    if (passwords.new !== passwords.confirm) {
      setError("New passwords do not match.");
      return;
    }

    if (passwords.new.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);
    try {
      await changePassword(passwords.current, passwords.new);
      showNotification("Password changed successfully!", "success");
      closeModal();
    } catch (err: any) {
      const detail = err.response?.data?.detail || "Failed to change password. Please check your current password.";
      setError(detail);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-md"
        onClick={closeModal}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 p-8 overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black dark:text-white tracking-tighter uppercase italic">
              Security <span className="text-primary text-sm not-italic font-black block tracking-widest mt-1">Change Password</span>
            </h2>
          </div>
          <button 
            onClick={closeModal}
            className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:scale-110 active:scale-95 transition-all text-slate-400 hover:text-rose-500"
          >
            <X size={20} />
          </button>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl flex gap-3 mb-8">
          <ShieldCheck className="text-blue-500 shrink-0" size={20} />
          <p className="text-xs text-blue-700 dark:text-blue-300 font-medium leading-relaxed">
            Changing your password will enhance your account security. Use a strong password you haven't used before.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="bg-rose-50 dark:bg-rose-900/20 p-3 rounded-xl flex items-center gap-2 text-rose-600 dark:text-rose-400 text-xs font-bold animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={14} strokeWidth={3} />
              {error}
            </div>
          )}

          {/* Current Password */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Current Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
              <input 
                required
                type="password" 
                placeholder="Enter current password"
                value={passwords.current}
                onChange={e => setPasswords({...passwords, current: e.target.value})}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary dark:text-white text-sm font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600"
              />
            </div>
          </div>

          <div className="h-px bg-slate-100 dark:bg-slate-800 my-2" />

          {/* New Password */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">New Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
              <input 
                required
                type="password" 
                placeholder="Minimum 6 characters"
                value={passwords.new}
                onChange={e => setPasswords({...passwords, new: e.target.value})}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white text-sm font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600"
              />
            </div>
          </div>

          {/* Confirm New Password */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Confirm New Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
              <input 
                required
                type="password" 
                placeholder="Re-type new password"
                value={passwords.confirm}
                onChange={e => setPasswords({...passwords, confirm: e.target.value})}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white text-sm font-bold placeholder:text-slate-300 dark:placeholder:text-slate-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-4 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-opacity-90 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/20 disabled:opacity-50 disabled:grayscale"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                Updating Security...
              </>
            ) : (
              'Change Password'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePasswordModal;
