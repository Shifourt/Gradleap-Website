import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { useCartStore } from '../store/useCartStore';
import api from '@/src/api/axios';
import { storage } from '../utils/storage';

interface User {
  id?: number | string;
  username: string;
  name: string;
  email: string;
  is_verified?: boolean;
  occupation?: string;
  address?: string;
  photo?: string;
  cover_photo?: string;
  bio?: string;
  role?: 'STUDENT' | 'INSTRUCTOR' | 'STAFF' | string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  register: (name: string, phone: string, email: string, password: string) => Promise<void>;
  resendOtp: (username: string) => Promise<void>;
  login: (username: string, password: string, remember?: boolean) => Promise<{ unverified?: boolean }>;
  verifyOtp: (username: string, otp: string, remember?: boolean) => Promise<void>;
  logout: () => void;
  requestPasswordReset: (username: string) => Promise<void>;
  confirmPasswordReset: (username: string, otp: string, newPassword: string) => Promise<void>;
  confirmPasswordSetup: (uid: string, token: string, newPassword: string) => Promise<void>;
  updateProfile: (data: any) => Promise<void>;
  changePassword: (oldPassword: string, newPassword: string) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [rememberMe, setRememberMe] = useState(true);

  useEffect(() => {
    const validateToken = async () => {
      const token = storage.getToken();
      
      // 🛡️ Pulse Fail-safe: If authentication takes longer than 7s, force-load the app anyway.
      // This prevents students from getting stuck behind an infinite loader if the API is slow.
      const safetyHandle = setTimeout(() => {
        if (loading) {
          console.warn("🛡️ Auth: Handshake timeout. Forcing application load...");
          setLoading(false);
        }
      }, 7000);

      if (token) {
        try {
          const res = await api.get('/token-validator/');
          if (res) {
            const userData = res as unknown as User;
            setUser(userData);
            storage.setUser(userData);
          } else {
            handleLogoutCleanup();
          }
        } catch (e) {
          console.error("🛡️ Auth: Validation failed.", e);
          handleLogoutCleanup();
        } finally {
          clearTimeout(safetyHandle);
          setLoading(false);
        }
      } else {
        clearTimeout(safetyHandle);
        setLoading(false);
      }
    };
    validateToken();
  }, []);

  const handleLogoutCleanup = () => {
    storage.removeToken();
    storage.removeUser();
    setUser(null);
  };

  const register = async (name: string, phone: string, email: string, password: string) => {
    console.log("API CALL: Register payload ->", { name, phone, email });
    await api.post('/customer/register/', { name, phone, email, password });
  };

  const verifyOtp = async (username: string, otp: string, remember: boolean = true) => {
    // 🔍 DEBUG LOG: Watch the exact payload going to the backend
    console.log("API CALL: Verifying OTP with payload ->", { username, otp });

    const res = await api.post('/otp/verify/', { username, otp }) as any;

    console.log("API CALL: Verify OTP Success ->", res);
    const { token, user: userData } = res;
    setRememberMe(remember);
    storage.setToken(token, remember);
    storage.setUser(userData, remember);
    setUser(userData);
    useCartStore.getState().syncCart();
  };

  const resendOtp = async (username: string) => {
    console.log("API CALL: Resend OTP payload ->", { username });
    await api.post('/otp/resend/', { username });
  };

  const login = async (username: string, password: string, remember: boolean = true) => {
    try {
      const res = await api.post('/login/', { username, password }) as any;
      const { token, user: userData } = res;
      setRememberMe(remember);
      storage.setToken(token, remember);
      storage.setUser(userData, remember);
      setUser(userData);
      useCartStore.getState().syncCart();
      return {};
    } catch (error: any) {
      const detail = error.response?.data?.detail;
      if (detail && typeof detail === 'object' && (detail.is_active === "False" || detail.is_active === false)) {
        return { unverified: true };
      }
      throw error;
    }
  };

  const requestPasswordReset = async (username: string) => {
    await api.post('/password-reset/', { username });
  };

  const confirmPasswordReset = async (username: string, otp: string, newPassword: string) => {
    await api.post('/password-reset/confirm/', {
      username,
      otp,
      new_password: newPassword
    });
  };

  const confirmPasswordSetup = async (uid: string, token: string, newPassword: string) => {
    // This uses the core Django reset endpoint logic but for the "Setup" flow
    await api.post('/password-reset/confirm-secure/', {
      uid,
      token,
      new_password: newPassword
    });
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
    const userData = res as any;
    setUser(userData);
    storage.setUser(userData, rememberMe);
  };


  const changePassword = async (oldPassword: string, newPassword: string) => {
    await api.post('/change-password/', {
      old_password: oldPassword,
      new_password: newPassword
    });
  };

  return (
    <AuthContext.Provider value={{
      user, loading, isAuthenticated: !!user,
      register, verifyOtp, resendOtp, login, logout, updateProfile,
      requestPasswordReset, confirmPasswordReset, confirmPasswordSetup, changePassword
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