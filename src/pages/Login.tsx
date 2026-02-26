import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../routes/routes';
import NavLogo from '../components/navbar/NavLogo';

const Login: React.FC = () => {
  // Renamed 'email' to 'identifier' since your API supports username OR email
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo =
    (location.state as { redirectTo?: string })?.redirectTo ||
    ROUTES.HOME;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // login now returns an object that might contain { unverified: true }
      const result = await login(identifier, password);

    if (result?.unverified) {
        // ✅ FIX 1 & 2: Use ROUTES constant and pass BOTH username and email 
        // We pass the identifier to both so the OTP screen has something to display
        navigate(ROUTES.VERIFYOTP, { 
            state: { 
                username: identifier, 
                email: identifier 
            } 
        });
        return;
      }

      // If successful and verified
      navigate(redirectTo, { replace: true });
    } catch (err: any) {
      // Improved error message handling
      const backendMessage = err.response?.data?.detail;
      setError(typeof backendMessage === 'string' ? backendMessage : 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-light dark:bg-dark py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-md w-full space-y-8 bg-card dark:bg-card-dark p-10 rounded-2xl shadow-xl border border-default transition-colors">

        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 mb-4">
            <NavLogo />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-200 transition-colors">Welcome back</h2>
          {location.state?.redirectTo ? (
            <div className="text-sm text-primary text-center">
              Please log in to continue your purchase
            </div>
          ) : (
            <p className="mt-2 text-sm text-muted transition-colors">
              Sign in to continue your learning journey
            </p>
          )}
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900 text-red-600 dark:text-red-400 text-sm p-3 rounded-lg border border-red-100 dark:border-red-800 transition-colors">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md -space-y-px">
            <div className="mb-4">
              <label htmlFor="identifier" className="sr-only">Username or Email</label>
              <input
                id="identifier"
                name="identifier"
                type="text" // Changed to text to support username/phone
                required
                className="input-field"
                placeholder="Username, Phone, or Email"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="input-field"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                className="h-4 w-4 text-primary focus:ring-primary border-default rounded transition-colors"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900 dark:text-slate-200 transition-colors">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <button type="button" className="font-medium text-primary hover:text-secondary transition-colors">
                Forgot password?
              </button>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full"
            >
              {isLoading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>

        <div className="text-center text-sm">
          <span className="text-muted transition-colors">Don't have an account? </span>
          <Link to={ROUTES.REGISTER} className="font-medium text-primary hover:text-secondary transition-colors">
            Register for free
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;