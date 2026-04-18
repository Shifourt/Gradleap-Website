import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

export const AdminProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user, loading, isAuthenticated } = useAuth();

    const userRole = (user?.role?.toUpperCase() || '').toUpperCase();
    const isInstructor = userRole === 'INSTRUCTOR';

    if (loading) {
        return (
            <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
        );
    }

    if (!isAuthenticated || !user) {
        return <Navigate to="/login" replace />;
    }

    const currentPath = window.location.pathname;

    const currentRole = userRole;

    // Role check - Only allow Superadmins and Staff in the Control Center
    const allowedRoles = ['SUPERADMIN', 'STAFF'];
    if (!currentRole || !allowedRoles.includes(currentRole)) {
        return (
            <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 text-center px-4">
                <h1 className="text-3xl font-bold text-slate-900 mb-2 font-anek">Unauthorized</h1>
                <p className="text-slate-500 mb-8 max-w-sm">You do not have permission to access the control center with your current account.</p>
                
                <div className="flex flex-col gap-3 w-full max-w-xs">
                    <button 
                        onClick={() => {
                            localStorage.clear();
                            window.location.href = '/admin/login';
                        }}
                        className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition shadow-lg shadow-red-900/10 uppercase tracking-widest text-[10px]"
                    >
                        Logout & Try Different Account
                    </button>
                    
                    <a href="/" className="px-6 py-3 bg-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-300 transition uppercase tracking-widest text-[10px]">
                        Return to Main Site
                    </a>
                </div>
            </div>
        );
    }

    return <>{children}</>;
};
