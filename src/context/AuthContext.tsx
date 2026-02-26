import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { useCartStore } from '../store/useCartStore';
import api from '@/src/api/axios'; 

interface User {
  username: string;
  name: string;
  email: string;
  is_verified?: boolean;
  occupation?: string;
  address?: string;
  photo?: string;       
  cover_photo?: string; 
  bio?: string;         
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  register: (username: string, name: string, email: string, password: string) => Promise<void>;
  verifyOtp: (username: string, otp: string) => Promise<void>;
  resendOtp: (username: string) => Promise<void>; // ✅ Added Resend
  login: (username: string, password: string) => Promise<{ unverified?: boolean }>;
  logout: () => void;
  updateProfile: (data: any) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const validateToken = async () => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        try {
          const res = await api.get('/token-validator/'); 
          if (res.data === true) {
            const savedUser = localStorage.getItem('user');
            if (savedUser) setUser(JSON.parse(savedUser));
          } else {
            handleLogoutCleanup();
          }
        } catch (err) {
          handleLogoutCleanup();
        }
      }
      setLoading(false);
    };
    validateToken();
  }, []);

  useEffect(() => {
    const checkAbandonedOrder = async () => {
      const pendingId = localStorage.getItem('pending_order_id');
      if (!pendingId || !user) return;

      try {
        const res = await api.get(`/order/orders/${pendingId}/`); 
        if (res.data.status === 'PAID' || res.data.payment_status === 'SUCCESS' || res.data.payment_status === 'Paid') {
          await useCartStore.getState().clearCart();
          localStorage.removeItem('pending_order_id');
          if (!window.location.pathname.includes('/dashboard')) {
             window.location.href = '/dashboard';
          }
        } else {
          localStorage.removeItem('pending_order_id');
        }
      } catch (error) {
        localStorage.removeItem('pending_order_id'); 
      }
    };
    checkAbandonedOrder();
  }, [user]); 

  const handleLogoutCleanup = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const register = async (username: string, name: string, email: string, password: string) => {
    await api.post('/customer/register/', { username, name, email, password });
  };

  const verifyOtp = async (username: string, otp: string) => {
    const res = await api.post('/otp/verify/', { username, otp });
    const { token, user: userData } = res.data;
    
    localStorage.setItem('auth_token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    useCartStore.getState().syncCart();
  };

  // ✅ The new Resend OTP function
  const resendOtp = async (username: string) => {
    await api.post('/otp/resend/', { username });
  };

  const login = async (username: string, password: string) => {
    try {
      const res = await api.post('/login/', { username, password });
      const { token, user: userData } = res.data;
      
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      useCartStore.getState().syncCart();
      return {};
    } catch (error: any) {
      if (error.response?.data?.detail?.is_active === false) {
        return { unverified: true };
      }
      throw error;
    }
  };

  const logout = async () => {
    try {
      await api.post('/logout/');
    } finally {
      handleLogoutCleanup();
    }
  };

  const updateProfile = async (formData: any) => {
    const res = await api.patch('/profile-update/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    setUser(res.data);
    localStorage.setItem('user', JSON.stringify(res.data));
  };

  return (
    <AuthContext.Provider value={{ 
      user, loading, isAuthenticated: !!user, 
      register, verifyOtp, resendOtp, login, logout, updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};