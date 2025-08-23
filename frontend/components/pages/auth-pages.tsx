import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/glass-card';
import { User, SorobanUserProfile } from '@/lib/types';
import { mockUser } from '@/lib/mock-data';
import { sorobanAuthService } from '@/lib/soroban-auth';
import { enhancedStellarIntegration } from '@/lib/enhanced-stellar-integration';
import {
  validateLoginForm,
  validateRegistrationForm,
  loginRateLimiter,
  registrationRateLimiter,
  formatValidationErrors
} from '@/lib/validation';
import { handleAuthError, ErrorHandler } from '@/lib/error-handler';

interface LoginPageProps {
  setUser: (user: User) => void;
  setCurrentPage: (page: string) => void;
  showToast: (message: string, type?: 'info' | 'success' | 'error' | 'warning') => void;
}

interface SignupPageProps {
  setUser: (user: User) => void;
  setCurrentPage: (page: string) => void;
  showToast: (message: string, type?: 'info' | 'success' | 'error' | 'warning') => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ setUser, setCurrentPage, showToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [userCount, setUserCount] = useState(0);

  // Load user count
  React.useEffect(() => {
    const loadUserCount = async () => {
      const count = await enhancedStellarIntegration.getUserCount();
      setUserCount(count);
    };
    loadUserCount();
  }, []);

  const handleLogin = async () => {
    // Clear previous validation errors
    setValidationErrors([]);

    // Validate form input
    const validation = validateLoginForm(email, password);
    if (!validation.isValid) {
      setValidationErrors(validation.errors);
      showToast(formatValidationErrors(validation.errors), 'error');
      return;
    }

    // Check rate limiting
    const clientId = `login_${email}`;
    if (!loginRateLimiter.isAllowed(clientId)) {
      const remainingTime = Math.ceil(loginRateLimiter.getRemainingTime(clientId) / 1000 / 60);
      showToast(`Too many login attempts. Please wait ${remainingTime} minutes before trying again.`, 'error');
      return;
    }

    setIsLoading(true);
    try {
      // Use enhanced Stellar integration with real user storage
      const result = await enhancedStellarIntegration.authenticateUser({ email, password });

      if (result.success && result.user) {
        // Reset rate limiter on successful login
        loginRateLimiter.reset(clientId);

        // Convert Soroban user profile to app User format
        const user: User = {
          ...mockUser,
          name: result.user.full_name,
          email: result.user.email,
          stellarAddress: result.user.stellar_address,
          walletConnected: true,
          isAuthenticated: true,
          createdAt: result.user.created_at,
          isActive: result.user.is_active,
        };

        setUser(user);
        setCurrentPage('dashboard');
        showToast('Welcome back to HomeSlice!', 'success');
      } else {
        const errorMessage = result.error || 'Authentication failed';
        showToast(errorMessage, 'error');
      }
    } catch (error) {
      const appError = handleAuthError(error);
      console.error('Login error:', appError);
      showToast(appError.userMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-black min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-md w-full">
        <GlassCard className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-gray-400">Sign in to your HomeSlice account</p>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="john@example.com"
                disabled={isLoading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-3 pr-10 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  placeholder="••••••••"
                  disabled={isLoading}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <Button
              className="w-full"
              size="lg"
              onClick={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>

            {/* Demo Instructions */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <p className="text-sm text-blue-300 font-medium mb-2">Getting Started</p>
              <p className="text-xs text-blue-200 mb-2">
                To test the application:
              </p>
              <div className="text-xs text-blue-200 space-y-1">
                <p>1. <strong>New user?</strong> Click "Sign Up" to create an account</p>
                <p>2. <strong>Existing user?</strong> Use your registered email and password</p>
                <p>3. <strong>Connect wallet</strong> to start investing</p>
              </div>
              <div className="mt-2 pt-2 border-t border-blue-500/20">
                <p className="text-xs text-blue-200">
                  <strong>Note:</strong> User data is stored locally in your browser
                </p>
                <p className="text-xs text-blue-200 mt-1">
                  <strong>Registered users:</strong> {userCount} | <strong>Admin:</strong> Ctrl+Shift+A
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Don&apos;t have an account?{' '}
              <button
                onClick={() => setCurrentPage('signup')}
                className="text-yellow-500 hover:text-yellow-400"
              >
                Sign up here
              </button>
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

const SignupPage: React.FC<SignupPageProps> = ({ setUser, setCurrentPage, showToast }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    // Clear previous validation errors
    setValidationErrors([]);

    // Validate form input
    const validation = validateRegistrationForm(email, fullName, password);
    if (!validation.isValid) {
      setValidationErrors(validation.errors);
      showToast(formatValidationErrors(validation.errors), 'error');
      return;
    }

    // Check rate limiting
    const clientId = `register_${email}`;
    if (!registrationRateLimiter.isAllowed(clientId)) {
      const remainingTime = Math.ceil(registrationRateLimiter.getRemainingTime(clientId) / 1000 / 60);
      showToast(`Too many registration attempts. Please wait ${remainingTime} minutes before trying again.`, 'error');
      return;
    }

    setIsLoading(true);
    try {
      // First, connect to Stellar wallet to get address
      const stellarAddress = await sorobanAuthService.connectWallet();
      if (!stellarAddress) {
        showToast('Please connect your Stellar wallet to continue', 'error');
        setIsLoading(false);
        return;
      }

      // Check if email already exists
      const emailExists = await sorobanAuthService.emailExists(email);
      if (emailExists) {
        showToast('An account with this email already exists', 'error');
        setIsLoading(false);
        return;
      }

      // Register user with enhanced Stellar integration
      const result = await enhancedStellarIntegration.registerUser({
        email,
        fullName,
        password,
        stellarAddress,
      });

      if (result.success && result.user) {
        // Convert Soroban user profile to app User format
        const user: User = {
          ...mockUser,
          name: result.user.full_name,
          email: result.user.email,
          stellarAddress: result.user.stellar_address,
          walletConnected: true,
          isAuthenticated: true,
          createdAt: result.user.created_at,
          isActive: result.user.is_active,
        };

        setUser(user);
        setCurrentPage('dashboard');
        showToast('Account created successfully! Welcome to HomeSlice!', 'success');
      } else {
        showToast(result.error || 'Registration failed', 'error');
      }
    } catch (error) {
      console.error('Signup error:', error);
      showToast('Registration failed. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-black min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-md w-full">
        <GlassCard className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Join HomeSlice</h2>
            <p className="text-gray-400">Start your real estate investment journey</p>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="John Doe"
                disabled={isLoading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="john@example.com"
                disabled={isLoading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-3 pr-10 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  placeholder="Create a password (min 6 characters)"
                  disabled={isLoading}
                  onKeyDown={(e) => e.key === 'Enter' && handleSignup()}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <Button
              className="w-full"
              size="lg"
              onClick={handleSignup}
              disabled={isLoading}
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </div>
          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Already have an account?{' '}
              <button 
                onClick={() => setCurrentPage('login')} 
                className="text-yellow-500 hover:text-yellow-400"
              >
                Sign in here
              </button>
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export { LoginPage, SignupPage };
