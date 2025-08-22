import React from 'react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/glass-card';
import { User } from '@/lib/types';
import { mockUser } from '@/lib/mock-data';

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
  const handleLogin = () => {
    setUser(mockUser);
    setCurrentPage('dashboard');
    showToast('Welcome back to HomeSlice!', 'success');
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
                className="w-full px-3 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="john@example.com"
                defaultValue="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <input
                type="password"
                className="w-full px-3 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="••••••••"
                defaultValue="password123"
              />
            </div>
            <Button className="w-full" size="lg" onClick={handleLogin}>
              Sign In
            </Button>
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
  const handleSignup = () => {
    setUser({...mockUser, name: 'New User'});
    setCurrentPage('dashboard');
    showToast('Account created! Connect your wallet to start investing.', 'success');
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
                className="w-full px-3 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500" 
                placeholder="John Doe" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full px-3 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500" 
                placeholder="john@example.com" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <input 
                type="password" 
                className="w-full px-3 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500" 
                placeholder="Create a password" 
              />
            </div>
            <Button className="w-full" size="lg" onClick={handleSignup}>
              Create Account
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
