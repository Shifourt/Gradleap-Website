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
            <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Unauthorized</h1>
                <p className="text-slate-500 mb-6">You do not have permission to access the control center.</p>
                <a href="/" className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
                    Return to Main Site
                </a>
            </div>
        );
    }

    return <>{children}</>;
};
