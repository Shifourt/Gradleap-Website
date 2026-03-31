import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AdminApp from './AdminApp';
import './index.css';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './components/NotificationContext';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AuthProvider>
            <NotificationProvider>
                <AdminApp />
            </NotificationProvider>
        </AuthProvider>
    </StrictMode>
);