import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { useCartStore } from '../store/useCartStore';
import api from '@/src/api/axios'; 

// ✅ Interface includes photo, cover_photo, and bio for data persistence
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
  login: (username: string, password: string) => Promise<{ unverified?: boolean }>;
  logout: () => void;
  updateProfile: (data: any) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // 1. Initial Token Validation
  useEffect(() => {
    const validateToken = async () => {
      const token = localStorage.getItem('auth_token');
      console.log("🔑 [Auth] Checking for saved token in LocalStorage:", token ? "Found" : "Not Found");

      if (token) {
        try {
          const res = await api.get('/token-validator/'); 
          if (res.data === true) {
            const savedUser = localStorage.getItem('user');
            console.log("👤 [Auth] Token valid. Loading user from LocalStorage:", savedUser);
            if (savedUser) setUser(JSON.parse(savedUser));
          } else {
            console.warn("⚠️ [Auth] Token expired or invalid according to backend.");
            handleLogoutCleanup();
          }
        } catch (err) {
          console.error("❌ [Auth] Token validation request failed:", err);
          handleLogoutCleanup();
        }
      }
      setLoading(false);
    };
    validateToken();
  }, []);

  // 🛡️ 2. GLOBAL ABANDONMENT RECOVERY
  useEffect(() => {
    const checkAbandonedOrder = async () => {
      const pendingId = localStorage.getItem('pending_order_id');
      if (!pendingId || !user) return;

      try {
        console.log(`🔍 [Auth] Checking status of pending order: ${pendingId}`);
        const res = await api.get(`/order/orders/${pendingId}/`); 
        
        if (res.data.status === 'PAID' || res.data.payment_status === 'SUCCESS' || res.data.payment_status === 'Paid') {
          console.log("✅ [Auth] Abandoned order was paid! Clearing cart.");
          await useCartStore.getState().clearCart();
          localStorage.removeItem('pending_order_id');
          if (!window.location.pathname.includes('/dashboard')) {
             window.location.href = '/dashboard';
          }
        } else {
          console.log("⚠️ [Auth] Abandoned order still unpaid.");
          localStorage.removeItem('pending_order_id');
        }
      } catch (error) {
        console.error("❌ [Auth] Failed to verify abandoned order:", error);
        localStorage.removeItem('pending_order_id'); 
      }
    };
    checkAbandonedOrder();
  }, [user]); 

  const handleLogoutCleanup = () => {
    console.log("🧹 [Auth] Performing logout cleanup...");
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const register = async (username: string, name: string, email: string, password: string) => {
    console.log(`📝 [Auth] Registering user: ${username}`);
    await api.post('/customer/register/', { username, name, email, password });
  };

  const verifyOtp = async (username: string, otp: string) => {
    console.log(`🔢 [Auth] Verifying OTP for: ${username}`);
    const res = await api.post('/otp/verify/', { username, otp });
    const { token, user: userData } = res.data;
    
    console.log("✅ [Auth] OTP Verified. Received User Data:", userData);
    
    localStorage.setItem('auth_token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    useCartStore.getState().syncCart();
  };

  const login = async (username: string, password: string) => {
    console.log(`🚀 [Auth] Attempting login for: ${username}`);
    try {
      const res = await api.post('/login/', { username, password });
      const { token, user: userData } = res.data;
      
      console.log("✅ [Auth] Login Successful. Received User Data:", userData);
      
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      useCartStore.getState().syncCart();
      return {};
    } catch (error: any) {
      console.error("❌ [Auth] Login Failed:", error.response?.data);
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
    console.log("📤 [Auth] Sending Profile Update (FormData)...");
    
    // Log the contents of FormData (since you can't log the object directly)
    for (let pair of formData.entries()) {
      console.log(`   👉 ${pair[0]}:`, pair[1]);
    }

    try {
      const res = await api.patch('/profile-update/', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      console.log("✅ [Auth] Profile Updated Successfully! Backend returned:", res.data);
      
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
    } catch (err: any) {
      console.error("❌ [Auth] Profile Update Failed:", err.response?.data || err.message);
      throw err;
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, loading, isAuthenticated: !!user, 
      register, verifyOtp, login, logout, updateProfile,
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