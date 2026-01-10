import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import api from '@/src/api/axios';

interface User {
  username: string;
  name: string;
  email: string;
  is_verified?: boolean;
  occupation?: string;
  address?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  register: (username: string, name: string, email: string, password: string) => Promise<void>;
  verifyOtp: (username: string, otp: string) => Promise<void>;
  login: (username: string, password: string) => Promise<{ unverified?: boolean }>;
  logout: () => void;
  updateProfile: (data: any) => Promise<void>; // use any or a specific Profile interface
  enrollInProduct: (productId: number, type: string) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const enrollInProduct = (productId: number, type: string) => {
  const purchasedKey = `purchased_${user?.username || 'guest'}`;
  const currentPurchases = JSON.parse(localStorage.getItem(purchasedKey) || '[]');
  
  const newItem = { id: productId, type, purchaseDate: new Date().toISOString() };
  
  // duplicate check
  if (!currentPurchases.some((item: any) => item.id === productId && item.type === type)) {
    const updatedPurchases = [...currentPurchases, newItem];
    localStorage.setItem(purchasedKey, JSON.stringify(updatedPurchases));
    }
  };

  useEffect(() => {
    const validateToken = async () => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        try {
          // If baseURL has /api/v1, use shorter paths:
          const res = await api.get('/token-validator/'); 
          if (res.data === true) {
            const savedUser = localStorage.getItem('user');
            if (savedUser) setUser(JSON.parse(savedUser));
          } else {
            handleLogoutCleanup();
          }
        } catch {
          handleLogoutCleanup();
        }
      }
      setLoading(false);
    };
    validateToken();
  }, []);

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
  };

  const login = async (username: string, password: string) => {
    try {
      const res = await api.post('/login/', { username, password });
      const { token, user: userData } = res.data;
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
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
    // Profile update often needs FormData if uploading photos
    const res = await api.patch('/profile-update/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    setUser(res.data);
    localStorage.setItem('user', JSON.stringify(res.data));
  };

  return (
    <AuthContext.Provider value={{ 
      user, loading, isAuthenticated: !!user, 
      register, verifyOtp, login, logout, updateProfile,
      enrollInProduct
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