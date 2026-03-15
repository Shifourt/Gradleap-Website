import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AdminApp from './AdminApp';
import './index.css';
import { AuthProvider } from './context/AuthContext';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AuthProvider>
            {/* 🚀 Remove <BrowserRouter> here if <Router> is inside AdminApp.tsx */}
            <AdminApp />
        </AuthProvider>
    </StrictMode>
);