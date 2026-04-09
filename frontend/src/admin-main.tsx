import React from 'react';
import ReactDOM from 'react-dom/client';
import AdminApp from './AdminApp';
import './index.css';
import { storage } from './utils/storage';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './components/NotificationContext';
import { ConfirmProvider } from './context/ConfirmContext';
import { LazyMotion, domMax } from "framer-motion";

const theme = storage.getTheme();
if (theme === 'dark') {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

const rootElement = document.getElementById('root');
if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <AuthProvider>
                <ConfirmProvider>
                    <NotificationProvider>
                        <LazyMotion features={domMax} strict>
                            <AdminApp />
                        </LazyMotion>
                    </NotificationProvider>
                </ConfirmProvider>
            </AuthProvider>
        </React.StrictMode>
    );
}
