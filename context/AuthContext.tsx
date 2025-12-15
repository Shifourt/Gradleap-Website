import React, {
  createContext,
  useState,
  useEffect,
  ReactNode,
  useContext,
} from 'react';

/* =======================
   Types
======================= */

interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'instructor' | 'admin';
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
}

/* =======================
   Context
======================= */

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

/* =======================
   Provider
======================= */

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  /* =======================
     Check Auth on Load
  ======================= */

  useEffect(() => {
    const token = localStorage.getItem('access_token');

    if (token) {
      console.log('🔐 Existing token found, restoring session');

      setUser({
        id: 1,
        email: 'demo@student.com',
        firstName: 'Demo',
        lastName: 'User',
        role: 'student',
      });
    }

    setLoading(false);
  }, []);

  /* =======================
     Login
  ======================= */

  const login = async (email: string, password: string) => {
    console.log('🟢 LOGIN REQUEST');
    console.log({ email, password });

    return new Promise<void>((resolve) => {
      setTimeout(() => {
        localStorage.setItem('access_token', 'mock_access_token');
        localStorage.setItem('refresh_token', 'mock_refresh_token');

        setUser({
          id: 1,
          email,
          firstName: 'Demo',
          lastName: 'User',
          role: 'student',
        });

        console.log('✅ LOGIN SUCCESS');
        resolve();
      }, 1000);
    });
  };

  /* =======================
     Register
  ======================= */

  const register = async (data: RegisterData) => {
    console.log('🟡 REGISTER REQUEST');
    console.log(data);

    return new Promise<void>((resolve) => {
      setTimeout(() => {
        localStorage.setItem('access_token', 'mock_access_token');
        localStorage.setItem('refresh_token', 'mock_refresh_token');

        setUser({
          id: Date.now(),
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          role: 'student',
        });

        console.log('✅ REGISTER SUCCESS');
        resolve();
      }, 1000);
    });
  };

  /* =======================
     Logout
  ======================= */

  const logout = () => {
    console.log('🔴 LOGOUT');

    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
  };

  /* =======================
     Provider Value
  ======================= */

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/* =======================
   Hook
======================= */

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
