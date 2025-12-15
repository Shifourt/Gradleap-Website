import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import api from '../api/axios';

interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'instructor' | 'admin';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    const token = localStorage.getItem('access_token');
    if (token) {
      try {
        // Mocking user fetch for demo if backend isn't live
        // const response = await api.get('/user/profile/');
        // setUser(response.data);
        
        // Simulating successful profile fetch
        setUser({
            id: 1,
            email: 'student@gradleap.com',
            firstName: 'Demo',
            lastName: 'User',
            role: 'student'
        });
      } catch (error) {
        logout();
      }
    }
    setLoading(false);
  };

  const login = async (email: string, password: string) => {
    // Real API call would be:
    // const response = await api.post('/auth/login/', { email, password });
    // localStorage.setItem('access_token', response.data.access);
    // localStorage.setItem('refresh_token', response.data.refresh);
    // setUser(response.data.user);

    // Mock Simulation
    return new Promise<void>((resolve) => {
        setTimeout(() => {
            localStorage.setItem('access_token', 'mock_access_token');
            localStorage.setItem('refresh_token', 'mock_refresh_token');
            setUser({
                id: 1,
                email: email,
                firstName: 'Demo',
                lastName: 'User',
                role: 'student'
            });
            resolve();
        }, 1000);
    });
  };

  const register = async (userData: any) => {
    // Real API: await api.post('/auth/register/', userData);
    return new Promise<void>((resolve) => setTimeout(resolve, 1000));
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      register, 
      logout,
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Export the hook for usage in components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};